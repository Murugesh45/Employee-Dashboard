import React from "react";

// ── Avatar ──────────────────────────────────────────────────────────────────
export function Avatar({ name, size = "md", color = "#6366f1" }) {
  const initials = name
    ? name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
    : "?";
  const sizes = { sm: 32, md: 44, lg: 72, xl: 96 };
  const px = sizes[size] || 44;
  return (
    <div
      style={{
        width: px, height: px, borderRadius: "50%",
        background: `linear-gradient(135deg, ${color}cc, ${color})`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "#fff", fontWeight: 700,
        fontSize: px * 0.36,
        flexShrink: 0, userSelect: "none",
        boxShadow: `0 2px 8px ${color}44`,
      }}
    >
      {initials}
    </div>
  );
}

// ── Badge ───────────────────────────────────────────────────────────────────
export function Badge({ label, color = "#6366f1" }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600,
      background: `${color}18`, color,
    }}>
      {label}
    </span>
  );
}

// ── StatusBadge ─────────────────────────────────────────────────────────────
export function StatusBadge({ status }) {
  const isActive = status === "Active";
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600,
      background: isActive ? "#10b98118" : "#ef444418",
      color: isActive ? "#10b981" : "#ef4444",
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: "50%",
        background: isActive ? "#10b981" : "#ef4444",
        display: "inline-block",
      }} />
      {status}
    </span>
  );
}

// ── Spinner ──────────────────────────────────────────────────────────────────
export function Spinner({ size = 36 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      border: `3px solid #e2e8f0`,
      borderTopColor: "#6366f1",
      animation: "spin 0.7s linear infinite",
    }} />
  );
}

// ── LoadingState ─────────────────────────────────────────────────────────────
export function LoadingState({ message = "Loading..." }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", gap: 16, padding: "80px 20px",
    }}>
      <Spinner size={48} />
      <p style={{ color: "#64748b", fontSize: 15 }}>{message}</p>
    </div>
  );
}

// ── ErrorState ───────────────────────────────────────────────────────────────
export function ErrorState({ message, onRetry }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", gap: 12, padding: "80px 20px", textAlign: "center",
    }}>
      <div style={{ fontSize: 48 }}>⚠️</div>
      <p style={{ color: "#ef4444", fontWeight: 600, fontSize: 16 }}>{message}</p>
      {onRetry && (
        <button onClick={onRetry} style={btnStyle}>Retry</button>
      )}
    </div>
  );
}

// ── EmptyState ───────────────────────────────────────────────────────────────
export function EmptyState({ message = "No results found." }) {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      gap: 10, padding: "60px 20px", color: "#94a3b8", textAlign: "center",
    }}>
      <span style={{ fontSize: 44 }}>🔍</span>
      <p style={{ fontSize: 15 }}>{message}</p>
    </div>
  );
}

// ── Card ──────────────────────────────────────────────────────────────────────
export function Card({ children, style = {}, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff", borderRadius: 16,
        boxShadow: "0 1px 3px rgba(0,0,0,0.07), 0 4px 16px rgba(0,0,0,0.04)",
        padding: "20px 24px", transition: "box-shadow 0.2s, transform 0.2s",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
      onMouseEnter={(e) => { if (onClick) { e.currentTarget.style.boxShadow = "0 4px 20px rgba(99,102,241,0.12)"; e.currentTarget.style.transform = "translateY(-2px)"; }}}
      onMouseLeave={(e) => { if (onClick) { e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.07), 0 4px 16px rgba(0,0,0,0.04)"; e.currentTarget.style.transform = ""; }}}
    >
      {children}
    </div>
  );
}

// ── Input ─────────────────────────────────────────────────────────────────────
export function Input({ label, name, value, onChange, onBlur, error, type = "text", placeholder, required, disabled }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>
          {label}{required && <span style={{ color: "#ef4444", marginLeft: 2 }}>*</span>}
        </label>
      )}
      <input
        type={type} name={name} value={value}
        onChange={onChange} onBlur={onBlur}
        placeholder={placeholder} disabled={disabled}
        style={{
          padding: "9px 12px", borderRadius: 8, fontSize: 14,
          border: `1.5px solid ${error ? "#ef4444" : "#e2e8f0"}`,
          outline: "none", transition: "border-color 0.2s",
          background: disabled ? "#f8fafc" : "#fff",
          color: "#111827",
          width: "100%", boxSizing: "border-box",
        }}
        onFocus={(e) => { if (!error) e.target.style.borderColor = "#6366f1"; }}
        onBlurCapture={(e) => { e.target.style.borderColor = error ? "#ef4444" : "#e2e8f0"; }}
      />
      {error && <p style={{ color: "#ef4444", fontSize: 12, margin: 0 }}>{error}</p>}
    </div>
  );
}

// ── Select ────────────────────────────────────────────────────────────────────
export function Select({ label, name, value, onChange, onBlur, error, options, required, disabled }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {label && (
        <label style={{ fontSize: 13, fontWeight: 600, color: "#374151" }}>
          {label}{required && <span style={{ color: "#ef4444", marginLeft: 2 }}>*</span>}
        </label>
      )}
      <select
        name={name} value={value} onChange={onChange} onBlur={onBlur}
        disabled={disabled}
        style={{
          padding: "9px 12px", borderRadius: 8, fontSize: 14,
          border: `1.5px solid ${error ? "#ef4444" : "#e2e8f0"}`,
          outline: "none", background: disabled ? "#f8fafc" : "#fff",
          color: "#111827", width: "100%", boxSizing: "border-box",
          cursor: disabled ? "default" : "pointer",
        }}
      >
        {options.map((opt) => (
          <option key={opt.value ?? opt} value={opt.value ?? opt}>
            {opt.label ?? opt}
          </option>
        ))}
      </select>
      {error && <p style={{ color: "#ef4444", fontSize: 12, margin: 0 }}>{error}</p>}
    </div>
  );
}

// ── Button ────────────────────────────────────────────────────────────────────
export function Button({ children, onClick, variant = "primary", type = "button", disabled, style = {} }) {
  const variants = {
    primary: { background: "#6366f1", color: "#fff", border: "none" },
    secondary: { background: "#f1f5f9", color: "#374151", border: "1.5px solid #e2e8f0" },
    danger: { background: "#ef444418", color: "#ef4444", border: "1.5px solid #ef444430" },
  };
  return (
    <button
      type={type} onClick={onClick} disabled={disabled}
      style={{
        padding: "9px 18px", borderRadius: 8, fontSize: 14, fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.6 : 1,
        transition: "all 0.15s", ...variants[variant], ...style,
      }}
    >
      {children}
    </button>
  );
}

const btnStyle = {
  padding: "9px 20px", borderRadius: 8, fontSize: 14, fontWeight: 600,
  background: "#6366f1", color: "#fff", border: "none", cursor: "pointer",
};
