import React, { useEffect } from "react";
import { useEmployees } from "../context/EmployeeContext";
import DashboardOverview from "../components/dashboard/DashboardOverview";
import EmployeeListComp from "../components/employees/EmployeeList";
import EmployeeDetailComp from "../components/employees/EmployeeDetail";

function useAutoFetch() {
  const { state, fetchEmployees } = useEmployees();
  useEffect(() => {
    if (state.employees.length === 0 && !state.loading) {
      fetchEmployees();
    }
  }, [state.employees.length, state.loading, fetchEmployees]);
}

export function DashboardPage() {
  useAutoFetch();
  return <DashboardOverview />;
}

export function EmployeesPage() {
  useAutoFetch();
  return <EmployeeListComp />;
}

export function EmployeeDetailPage() {
  useAutoFetch();
  return <EmployeeDetailComp />;
}
