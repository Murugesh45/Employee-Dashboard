import React, { createContext, useContext, useReducer, useCallback } from "react";
import { mockEmployees } from "../data/employees";

const EmployeeContext = createContext();

const initialState = {
  employees: [],
  loading: false,
  error: null,
  searchQuery: "",
  departmentFilter: "All",
  currentPage: 1,
  pageSize: 6,
};

function employeeReducer(state, action) {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, employees: action.payload };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "UPDATE_EMPLOYEE":
      return {
        ...state,
        employees: state.employees.map((emp) =>
          emp.id === action.payload.id ? action.payload : emp
        ),
      };
    case "SET_SEARCH":
      return { ...state, searchQuery: action.payload, currentPage: 1 };
    case "SET_DEPARTMENT_FILTER":
      return { ...state, departmentFilter: action.payload, currentPage: 1 };
    case "SET_PAGE":
      return { ...state, currentPage: action.payload };
    default:
      return state;
  }
}

export function EmployeeProvider({ children }) {
  const [state, dispatch] = useReducer(employeeReducer, initialState);

  const fetchEmployees = useCallback(async () => {
    dispatch({ type: "FETCH_START" });
    try {
      // Simulate API delay
      await new Promise((r) => setTimeout(r, 800));
      dispatch({ type: "FETCH_SUCCESS", payload: mockEmployees });
    } catch {
      dispatch({ type: "FETCH_ERROR", payload: "Failed to load employees. Please try again." });
    }
  }, []);

  const updateEmployee = useCallback(async (updatedEmployee) => {
    await new Promise((r) => setTimeout(r, 400));
    dispatch({ type: "UPDATE_EMPLOYEE", payload: updatedEmployee });
  }, []);

  const setSearch = useCallback((query) => {
    dispatch({ type: "SET_SEARCH", payload: query });
  }, []);

  const setDepartmentFilter = useCallback((dept) => {
    dispatch({ type: "SET_DEPARTMENT_FILTER", payload: dept });
  }, []);

  const setPage = useCallback((page) => {
    dispatch({ type: "SET_PAGE", payload: page });
  }, []);

  const getFilteredEmployees = useCallback(() => {
    return state.employees.filter((emp) => {
      const matchesSearch = emp.name
        .toLowerCase()
        .includes(state.searchQuery.toLowerCase());
      const matchesDept =
        state.departmentFilter === "All" ||
        emp.department === state.departmentFilter;
      return matchesSearch && matchesDept;
    });
  }, [state.employees, state.searchQuery, state.departmentFilter]);

  const getPaginatedEmployees = useCallback(() => {
    const filtered = getFilteredEmployees();
    const start = (state.currentPage - 1) * state.pageSize;
    return {
      employees: filtered.slice(start, start + state.pageSize),
      total: filtered.length,
      totalPages: Math.ceil(filtered.length / state.pageSize),
    };
  }, [getFilteredEmployees, state.currentPage, state.pageSize]);

  const getStats = useCallback(() => {
    const emps = state.employees;
    const depts = [...new Set(emps.map((e) => e.department))];
    const deptCounts = depts.map((d) => ({
      name: d,
      count: emps.filter((e) => e.department === d).length,
    }));
    return {
      total: emps.length,
      active: emps.filter((e) => e.status === "Active").length,
      inactive: emps.filter((e) => e.status === "Inactive").length,
      departments: depts.length,
      deptCounts,
    };
  }, [state.employees]);

  return (
    <EmployeeContext.Provider
      value={{
        state,
        fetchEmployees,
        updateEmployee,
        setSearch,
        setDepartmentFilter,
        setPage,
        getFilteredEmployees,
        getPaginatedEmployees,
        getStats,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
}

export function useEmployees() {
  const ctx = useContext(EmployeeContext);
  if (!ctx) throw new Error("useEmployees must be used within EmployeeProvider");
  return ctx;
}
