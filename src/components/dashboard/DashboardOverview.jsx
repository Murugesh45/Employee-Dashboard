import React from "react";
import { useNavigate } from "react-router-dom";
import { useEmployees } from "../../context/EmployeeContext";
import { Card, LoadingState, ErrorState } from "../common/UI";
import { getDeptColor } from "../../utils/helpers";

export default function DashboardOverview() {
  const { state, getStats, fetchEmployees } = useEmployees();
  const navigate = useNavigate();
  const stats = getStats();

  if (state.loading) return <LoadingState message="Loading dashboard..." />;
  if (state.error) return <ErrorState message={state.error} onRetry={fetchEmployees} />;

  const maxCount = Math.max(...stats.deptCounts.map((d) => d.count), 1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {/* Header */}
      <div>
        <h1 style={heading}>Dashboard</h1>
        <p style={subHeading}>Welcome back — here's a snapshot of your team.</p>
      </div>

      {/* Stat cards */}
      <div style={gridFour}>
        <StatCard
          label="Total Employees" value={stats.total}
          icon="👥" color="#6366f1" sub="All headcount"
        />
        <StatCard
          label="Active" value={stats.active}
          icon="✅" color="#10b981" sub={`${Math.round((stats.active / stats.total) * 100) || 0}% of team`}
        />
        <StatCard
          label="Inactive" value={stats.inactive}
          icon="⏸" color="#f59e0b" sub="On leave or offboarded"
        />
        <StatCard
          label="Departments" value={stats.departments}
          icon="🏢" color="#8b5cf6" sub="Active teams"
        />
      </div>

      {/* Charts row */}
      <div style={chartsRow}>
        {/* Dept bar chart */}
        <Card style={{ flex: 1.4 }}>
          <h3 style={cardTitle}>Headcount by Department</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
            {[...stats.deptCounts].sort((a, b) => b.count - a.count).map((dept) => (
              <div key={dept.name}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontSize: 13, color: "#374151", fontWeight: 500 }}>{dept.name}</span>
                  <span style={{ fontSize: 13, color: "#64748b", fontWeight: 600 }}>{dept.count}</span>
                </div>
                <div style={{ height: 8, background: "#f1f5f9", borderRadius: 99 }}>
                  <div
                    style={{
                      height: 8, borderRadius: 99,
                      width: `${(dept.count / maxCount) * 100}%`,
                      background: getDeptColor(dept.name),
                      transition: "width 0.6s ease",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Status donut */}
        <Card style={{ flex: 0.8, display: "flex", flexDirection: "column" }}>
          <h3 style={cardTitle}>Employment Status</h3>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 24, marginTop: 16 }}>
            <DonutChart active={stats.active} inactive={stats.inactive} total={stats.total} />
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
              <LegendItem color="#10b981" label="Active" count={stats.active} />
              <LegendItem color="#f59e0b" label="Inactive" count={stats.inactive} />
            </div>
          </div>
        </Card>
      </div>

      {/* Recent employees */}
      <Card>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={cardTitle}>Recent Employees</h3>
          <button onClick={() => navigate("/employees")} style={linkBtn}>View all →</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
          {state.employees.slice(0, 5).map((emp) => (
            <div
              key={emp.id} onClick={() => navigate(`/employees/${emp.id}`)}
              style={recentRow}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <div style={{ ...avatarCircle, background: getDeptColor(emp.department) }}>
                {emp.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontWeight: 600, fontSize: 14, color: "#111827" }}>{emp.name}</p>
                <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>{emp.role}</p>
              </div>
              <span style={{
                fontSize: 12, fontWeight: 600, padding: "2px 10px", borderRadius: 20,
                background: emp.department === "Engineering" ? "#6366f118" : "#f1f5f9",
                color: getDeptColor(emp.department),
              }}>
                {emp.department}
              </span>
              <span style={{ fontSize: 18, color: "#cbd5e1" }}>›</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function StatCard({ label, value, icon, color, sub }) {
  return (
    <Card style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <p style={{ margin: 0, fontSize: 13, color: "#64748b", fontWeight: 500, marginBottom: 6 }}>{label}</p>
          <p style={{ margin: 0, fontSize: 34, fontWeight: 800, color: "#111827", lineHeight: 1 }}>{value}</p>
          <p style={{ margin: "6px 0 0", fontSize: 12, color: "#94a3b8" }}>{sub}</p>
        </div>
        <div style={{ fontSize: 28, opacity: 0.85 }}>{icon}</div>
      </div>
      <div style={{
        position: "absolute", bottom: -18, right: -18, width: 80, height: 80,
        borderRadius: "50%", background: `${color}10`,
      }} />
    </Card>
  );
}

function DonutChart({ active, inactive, total }) {
  const r = 60, cx = 70, cy = 70, stroke = 18;
  const circ = 2 * Math.PI * r;
  const activePct = total ? (active / total) * circ : 0;

  return (
    <svg width={140} height={140} viewBox="0 0 140 140">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#f1f5f9" strokeWidth={stroke} />
      <circle
        cx={cx} cy={cy} r={r} fill="none"
        stroke="#10b981" strokeWidth={stroke}
        strokeDasharray={`${activePct} ${circ}`}
        strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}
        style={{ transition: "stroke-dasharray 0.8s ease" }}
      />
      <text x={cx} y={cy - 6} textAnchor="middle" fontSize="20" fontWeight="800" fill="#111827">{total}</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fontSize="11" fill="#94a3b8">total</text>
    </svg>
  );
}

function LegendItem({ color, label, count }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />
      <span style={{ fontSize: 13, color: "#64748b" }}>{label}</span>
      <span style={{ fontSize: 13, fontWeight: 700, color: "#111827" }}>{count}</span>
    </div>
  );
}

const heading = { margin: 0, fontSize: 26, fontWeight: 800, color: "#111827" };
const subHeading = { margin: "4px 0 0", color: "#64748b", fontSize: 15 };
const gridFour = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16 };
const chartsRow = { display: "flex", gap: 16, flexWrap: "wrap" };
const cardTitle = { margin: 0, fontSize: 15, fontWeight: 700, color: "#111827" };
const linkBtn = { background: "none", border: "none", color: "#6366f1", fontWeight: 600, fontSize: 14, cursor: "pointer" };
const avatarCircle = {
  width: 36, height: 36, borderRadius: "50%",
  display: "flex", alignItems: "center", justifyContent: "center",
  color: "#fff", fontWeight: 700, fontSize: 12, flexShrink: 0,
};
const recentRow = {
  display: "flex", alignItems: "center", gap: 12,
  padding: "10px 8px", borderRadius: 8, cursor: "pointer",
  transition: "background 0.15s",
};
