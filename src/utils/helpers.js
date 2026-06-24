export const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export const formatSalary = (amount) => {
  if (!amount) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export const getInitials = (name) => {
  if (!name) return "?";
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
};

export const DEPT_COLORS = {
  Engineering: "#6366f1",
  Design: "#ec4899",
  Marketing: "#f59e0b",
  Sales: "#10b981",
  HR: "#3b82f6",
  Finance: "#8b5cf6",
  Operations: "#06b6d4",
  Product: "#f97316",
};

export const getDeptColor = (dept) => DEPT_COLORS[dept] || "#64748b";

export const validators = {
  name: (v) => (!v?.trim() ? "Name is required" : v.trim().length < 2 ? "Name too short" : ""),
  email: (v) =>
    !v?.trim()
      ? "Email is required"
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
      ? "Enter a valid email"
      : "",
  phone: (v) =>
    !v?.trim()
      ? "Phone is required"
      : !/^[\+\d\s\-]{8,}$/.test(v)
      ? "Enter a valid phone number"
      : "",
  role: (v) => (!v?.trim() ? "Role is required" : ""),
  department: (v) => (!v ? "Department is required" : ""),
  location: (v) => (!v?.trim() ? "Location is required" : ""),
};
