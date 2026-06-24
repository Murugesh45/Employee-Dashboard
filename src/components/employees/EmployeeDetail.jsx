import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useEmployees } from "../../context/EmployeeContext";
import { useForm } from "../../hooks/useForm";
import {
  Card, LoadingState, ErrorState, StatusBadge, Avatar, Button, Input, Select,
} from "../common/UI";
import { getDeptColor, formatDate, formatSalary, validators } from "../../utils/helpers";
import { departments } from "../../data/employees";

export default function EmployeeDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, updateEmployee } = useEmployees();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const employee = state.employees.find((e) => e.id === id);

  const formValidators = useMemo(() => ({
    name: validators.name,
    email: validators.email,
    phone: validators.phone,
    role: validators.role,
    department: validators.department,
    location: validators.location,
  }), []);

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, reset, setValues } =
    useForm(employee || {}, formValidators);

  useEffect(() => {
    if (employee) setValues(employee);
  }, [employee, setValues]);

  if (state.loading) return <LoadingState message="Loading employee…" />;
  if (!employee) return (
    <ErrorState
      message="Employee not found."
      onRetry={() => navigate("/employees")}
    />
  );

  const color = getDeptColor(employee.department);

  const handleSave = handleSubmit(async (vals) => {
    setSaving(true);
    await updateEmployee(vals);
    setSaving(false);
    setSaveSuccess(true);
    setEditing(false);
    setTimeout(() => setSaveSuccess(false), 2500);
  });

  const handleCancel = () => {
    reset(employee);
    setEditing(false);
  };

  const deptOptions = ["", ...departments].map((d) => ({
    value: d,
    label: d || "Select department",
  }));

  const statusOptions = ["Active", "Inactive"].map((s) => ({ value: s, label: s }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Back button */}
      <button onClick={() => navigate("/employees")} style={backBtn}>
        ← Back to Employees
      </button>

      {/* Success toast */}
      {saveSuccess && (
        <div style={toastStyle}>
          ✅ Changes saved successfully.
        </div>
      )}

      {/* Profile header */}
      <Card>
        <div style={profileHeader}>
          <Avatar name={employee.name} size="xl" color={color} />
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: "#111827" }}>{employee.name}</h2>
                <p style={{ margin: "4px 0 0", fontSize: 15, color: "#6366f1", fontWeight: 600 }}>{employee.role}</p>
                <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
                  <StatusBadge status={employee.status} />
                  <span style={{ fontSize: 13, color: getDeptColor(employee.department), fontWeight: 600, background: `${color}15`, padding: "2px 10px", borderRadius: 20 }}>
                    {employee.department}
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {!editing ? (
                  <Button onClick={() => setEditing(true)}>✏️ Edit</Button>
                ) : (
                  <>
                    <Button variant="secondary" onClick={handleCancel} disabled={saving}>Cancel</Button>
                    <Button onClick={handleSave} disabled={saving}>
                      {saving ? "Saving…" : "Save changes"}
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div style={twoCol}>
        {/* Info / Edit form */}
        <Card style={{ flex: 1.5 }}>
          <h3 style={sectionTitle}>
            {editing ? "✏️ Edit Employee" : "Employee Information"}
          </h3>

          {editing ? (
            <form onSubmit={handleSave} style={formGrid}>
              <Input
                label="Full Name" name="name" value={values.name || ""}
                onChange={handleChange} onBlur={handleBlur}
                error={touched.name && errors.name} required
              />
              <Input
                label="Email" name="email" value={values.email || ""}
                onChange={handleChange} onBlur={handleBlur}
                error={touched.email && errors.email} type="email" required
              />
              <Input
                label="Phone" name="phone" value={values.phone || ""}
                onChange={handleChange} onBlur={handleBlur}
                error={touched.phone && errors.phone} required
              />
              <Input
                label="Role / Title" name="role" value={values.role || ""}
                onChange={handleChange} onBlur={handleBlur}
                error={touched.role && errors.role} required
              />
              <Select
                label="Department" name="department" value={values.department || ""}
                onChange={handleChange} onBlur={handleBlur}
                error={touched.department && errors.department}
                options={deptOptions} required
              />
              <Select
                label="Status" name="status" value={values.status || "Active"}
                onChange={handleChange} options={statusOptions}
              />
              <Input
                label="Location" name="location" value={values.location || ""}
                onChange={handleChange} onBlur={handleBlur}
                error={touched.location && errors.location} required
              />
              <Input
                label="Manager" name="manager" value={values.manager || ""}
                onChange={handleChange}
              />
            </form>
          ) : (
            <div style={infoGrid}>
              <InfoField label="Employee ID" value={employee.id} />
              <InfoField label="Email" value={employee.email} />
              <InfoField label="Phone" value={employee.phone} />
              <InfoField label="Location" value={employee.location} />
              <InfoField label="Department" value={employee.department} />
              <InfoField label="Manager" value={employee.manager} />
              <InfoField label="Join Date" value={formatDate(employee.joinDate)} />
              <InfoField label="Salary" value={formatSalary(employee.salary)} />
            </div>
          )}
        </Card>

        {/* Right col */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Bio */}
          <Card>
            <h3 style={sectionTitle}>About</h3>
            <p style={{ fontSize: 14, color: "#374151", lineHeight: 1.7, margin: "10px 0 0" }}>
              {employee.bio || "No bio available."}
            </p>
          </Card>

          {/* Skills */}
          <Card>
            <h3 style={sectionTitle}>Skills</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
              {(employee.skills || []).map((skill) => (
                <span key={skill} style={skillTag}>{skill}</span>
              ))}
            </div>
          </Card>

          {/* Quick stats */}
          <Card>
            <h3 style={sectionTitle}>Quick Info</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
              <QuickStat icon="💰" label="Annual Salary" value={formatSalary(employee.salary)} color={color} />
              <QuickStat icon="📅" label="Joined" value={formatDate(employee.joinDate)} color={color} />
              <QuickStat icon="👤" label="Reports to" value={employee.manager} color={color} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function InfoField({ label, value }) {
  return (
    <div>
      <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 3 }}>
        {label}
      </p>
      <p style={{ margin: 0, fontSize: 14, color: "#111827", fontWeight: 500 }}>{value || "—"}</p>
    </div>
  );
}

function QuickStat({ icon, label, value, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ fontSize: 18 }}>{icon}</span>
      <div>
        <p style={{ margin: 0, fontSize: 11, color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</p>
        <p style={{ margin: 0, fontSize: 14, color: "#111827", fontWeight: 600 }}>{value || "—"}</p>
      </div>
    </div>
  );
}

const profileHeader = { display: "flex", gap: 20, alignItems: "flex-start", flexWrap: "wrap" };
const twoCol = { display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" };
const sectionTitle = { margin: 0, fontSize: 15, fontWeight: 700, color: "#111827" };
const infoGrid = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px 24px", marginTop: 18 };
const formGrid = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px 20px", marginTop: 18 };
const skillTag = {
  padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600,
  background: "#f1f5f9", color: "#374151",
};
const backBtn = {
  background: "none", border: "none", cursor: "pointer",
  color: "#6366f1", fontWeight: 600, fontSize: 14, padding: 0,
  display: "flex", alignItems: "center", gap: 4,
  alignSelf: "flex-start",
};
const toastStyle = {
  padding: "12px 18px", borderRadius: 10, background: "#10b98118",
  color: "#059669", fontWeight: 600, fontSize: 14, border: "1px solid #10b98140",
};
