import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { EmployeeProvider } from "./context/EmployeeContext";
import Sidebar from "./components/common/Sidebar";
import { DashboardPage, EmployeesPage, EmployeeDetailPage } from "./pages/index";
import "./index.css";

function Layout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      <Sidebar />
      <main style={{
        flex: 1, padding: "28px 32px", overflowY: "auto",
        maxWidth: "100%", boxSizing: "border-box",
      }}>
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <EmployeeProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/employees/:id" element={<EmployeeDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </EmployeeProvider>
  );
}
