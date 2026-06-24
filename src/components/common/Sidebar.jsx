import React, { useState } from "react";
import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: "⊞", end: true },
  { to: "/employees", label: "Employees", icon: "👥" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Mobile overlay nav */}
      <nav style={mobileNav}>
        {NAV_ITEMS.map(({ to, label, icon, end }) => (
          <NavLink
            key={to} to={to} end={end}
            style={({ isActive }) => ({ ...mobileLink, ...(isActive ? mobileLinkActive : {}) })}
          >
            <span>{icon}</span>
            <span style={{ fontSize: 11 }}>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Desktop sidebar */}
      <aside style={{ ...sidebar, width: collapsed ? 68 : 220, transition: "width 0.22s ease" }}>
        <div style={logoArea}>
          {!collapsed && (
            <div>
              <div style={logoMark}>EM</div>
            </div>
          )}
          {!collapsed && <span style={logoText}>EmpDesk</span>}
          <button onClick={() => setCollapsed((c) => !c)} style={collapseBtn} title="Toggle sidebar">
            {collapsed ? "›" : "‹"}
          </button>
        </div>

        <div style={navSection}>
          {!collapsed && <p style={navLabel}>MAIN MENU</p>}
          {NAV_ITEMS.map(({ to, label, icon, end }) => (
            <NavLink
              key={to} to={to} end={end}
              style={({ isActive }) => ({
                ...navItem,
                ...(isActive ? navItemActive : {}),
                justifyContent: collapsed ? "center" : "flex-start",
                padding: collapsed ? "10px 0" : "10px 14px",
              })}
              title={collapsed ? label : undefined}
            >
              <span style={{ fontSize: 18 }}>{icon}</span>
              {!collapsed && <span style={{ fontSize: 14 }}>{label}</span>}
            </NavLink>
          ))}
        </div>

        <div style={footer}>
          {!collapsed && <p style={footerText}>v1.0.0</p>}
        </div>
      </aside>
    </>
  );
}

const sidebar = {
  background: "#0f172a",
  display: "flex", flexDirection: "column",
  height: "100vh", position: "sticky", top: 0,
  flexShrink: 0, overflow: "hidden",
};

const logoArea = {
  display: "flex", alignItems: "center", gap: 10,
  padding: "20px 14px 14px", borderBottom: "1px solid #1e293b",
};
const logoMark = {
  width: 34, height: 34, borderRadius: 8, background: "#6366f1",
  display: "flex", alignItems: "center", justifyContent: "center",
  color: "#fff", fontWeight: 800, fontSize: 13, flexShrink: 0,
};
const logoText = { color: "#f1f5f9", fontWeight: 700, fontSize: 17, flex: 1, whiteSpace: "nowrap" };
const collapseBtn = {
  background: "#1e293b", border: "none", color: "#94a3b8",
  cursor: "pointer", borderRadius: 6, width: 24, height: 24,
  display: "flex", alignItems: "center", justifyContent: "center",
  fontSize: 16, flexShrink: 0,
};
const navSection = { flex: 1, padding: "12px 8px", display: "flex", flexDirection: "column", gap: 2 };
const navLabel = { fontSize: 10, fontWeight: 700, color: "#475569", letterSpacing: "0.08em", margin: "4px 6px 6px" };
const navItem = {
  display: "flex", alignItems: "center", gap: 10,
  borderRadius: 8, textDecoration: "none", color: "#94a3b8",
  transition: "all 0.15s", fontWeight: 500,
};
const navItemActive = { background: "#6366f118", color: "#818cf8" };
const footer = { padding: "12px 14px", borderTop: "1px solid #1e293b" };
const footerText = { fontSize: 11, color: "#334155", margin: 0 };

const mobileNav = {
  display: "none",
  position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
  background: "#0f172a", borderTop: "1px solid #1e293b",
  flexDirection: "row", justifyContent: "space-around",
  padding: "8px 0 12px",
};
const mobileLink = {
  display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
  color: "#94a3b8", textDecoration: "none", padding: "4px 16px",
  borderRadius: 8, fontSize: 20,
};
const mobileLinkActive = { color: "#818cf8" };
