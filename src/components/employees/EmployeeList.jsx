import React from "react";
import { useNavigate } from "react-router-dom";
import { useEmployees } from "../../context/EmployeeContext";
import { Card, LoadingState, ErrorState, EmptyState, StatusBadge } from "../common/UI";
import { departments } from "../../data/employees";
import { getDeptColor, formatDate } from "../../utils/helpers";

export default function EmployeeList() {
  const navigate = useNavigate();
  const {
    state, fetchEmployees, setSearch, setDepartmentFilter, setPage, getPaginatedEmployees,
  } = useEmployees();

  if (state.loading) return <LoadingState message="Loading employees..." />;
  if (state.error) return <ErrorState message={state.error} onRetry={fetchEmployees} />;

  const { employees, total, totalPages } = getPaginatedEmployees();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1 style={heading}>Employees</h1>
          <p style={subHeading}>{total} member{total !== 1 ? "s" : ""} found</p>
        </div>
      </div>

      {/* Search + Filter bar */}
      <Card style={{ padding: "14px 20px" }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
            <span style={searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Search by name…"
              value={state.searchQuery}
              onChange={(e) => setSearch(e.target.value)}
              style={searchInput}
            />
            {state.searchQuery && (
              <button onClick={() => setSearch("")} style={clearBtn}>✕</button>
            )}
          </div>

          <select
            value={state.departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            style={filterSelect}
          >
            <option value="All">All Departments</option>
            {departments.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>

          {(state.searchQuery || state.departmentFilter !== "All") && (
            <button
              onClick={() => { setSearch(""); setDepartmentFilter("All"); }}
              style={resetBtn}
            >
              Clear filters
            </button>
          )}
        </div>
      </Card>

      {/* Employee grid */}
      {employees.length === 0 ? (
        <EmptyState message="No employees match your search. Try adjusting the filters." />
      ) : (
        <div style={grid}>
          {employees.map((emp) => (
            <EmployeeCard
              key={emp.id} employee={emp}
              onClick={() => navigate(`/employees/${emp.id}`)}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={paginationRow}>
          <button
            onClick={() => setPage(state.currentPage - 1)}
            disabled={state.currentPage === 1}
            style={{ ...pageBtn, opacity: state.currentPage === 1 ? 0.4 : 1 }}
          >
            ← Prev
          </button>

          <div style={{ display: "flex", gap: 4 }}>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p} onClick={() => setPage(p)}
                style={{ ...pageBtn, ...(p === state.currentPage ? pageBtnActive : {}) }}
              >
                {p}
              </button>
            ))}
          </div>

          <button
            onClick={() => setPage(state.currentPage + 1)}
            disabled={state.currentPage === totalPages}
            style={{ ...pageBtn, opacity: state.currentPage === totalPages ? 0.4 : 1 }}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

function EmployeeCard({ employee: emp, onClick }) {
  const color = getDeptColor(emp.department);
  return (
    <Card onClick={onClick} style={{ padding: "20px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
        <div style={{ ...avatar, background: color }}>
          {emp.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={empName}>{emp.name}</p>
          <p style={empRole}>{emp.role}</p>
        </div>
        <StatusBadge status={emp.status} />
      </div>

      <div style={metaRow}>
        <MetaItem icon="🏢" text={emp.department} color={color} />
        <MetaItem icon="📍" text={emp.location} />
      </div>

      <div style={footerRow}>
        <span style={{ fontSize: 12, color: "#94a3b8" }}>Joined {formatDate(emp.joinDate)}</span>
        <span style={{ fontSize: 12, color: "#6366f1", fontWeight: 600 }}>View details →</span>
      </div>
    </Card>
  );
}

function MetaItem({ icon, text, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      <span style={{ fontSize: 13 }}>{icon}</span>
      <span style={{ fontSize: 13, color: color || "#64748b", fontWeight: color ? 600 : 400 }}>{text}</span>
    </div>
  );
}

const heading = { margin: 0, fontSize: 26, fontWeight: 800, color: "#111827" };
const subHeading = { margin: "4px 0 0", color: "#64748b", fontSize: 14 };
const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 };
const avatar = {
  width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
  display: "flex", alignItems: "center", justifyContent: "center",
  color: "#fff", fontWeight: 700, fontSize: 14,
};
const empName = { margin: 0, fontWeight: 700, fontSize: 15, color: "#111827", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };
const empRole = { margin: "2px 0 0", fontSize: 13, color: "#64748b" };
const metaRow = { display: "flex", gap: 16, marginTop: 14, flexWrap: "wrap" };
const footerRow = { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, paddingTop: 12, borderTop: "1px solid #f1f5f9" };
const paginationRow = { display: "flex", justifyContent: "center", alignItems: "center", gap: 8, flexWrap: "wrap" };
const pageBtn = { padding: "7px 14px", borderRadius: 8, border: "1.5px solid #e2e8f0", background: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 500, color: "#374151", transition: "all 0.15s" };
const pageBtnActive = { background: "#6366f1", color: "#fff", borderColor: "#6366f1" };
const searchIcon = { position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: 14, pointerEvents: "none" };
const searchInput = {
  width: "100%", boxSizing: "border-box",
  padding: "9px 32px 9px 34px", borderRadius: 8,
  border: "1.5px solid #e2e8f0", fontSize: 14, outline: "none",
  color: "#111827",
};
const clearBtn = { position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "#94a3b8", fontSize: 14 };
const filterSelect = {
  padding: "9px 12px", borderRadius: 8, border: "1.5px solid #e2e8f0",
  fontSize: 14, color: "#374151", background: "#fff", cursor: "pointer", outline: "none",
};
const resetBtn = {
  padding: "9px 14px", borderRadius: 8, border: "1.5px solid #e2e8f0",
  background: "#fff", cursor: "pointer", fontSize: 13, color: "#64748b", fontWeight: 500,
};
