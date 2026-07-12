import { lazy, Suspense } from "react";

let Login = lazy(() => import("./Component/Login-page/Login"));
let Signup = lazy(() => import("./Component/Signup-page/Signup"))
let Panel = lazy(() => import ("./Component/Admin/Panel"))



import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./Component/Admin/Dashboard";
import Employees from "./Component/Admin/Pages/Employees";
import Attendance from "./Component/Admin/Pages/Attendance";
import Performance from "./Component/Admin/Pages/Performance";
import LeaveRequest from "./Component/Admin/Pages/LeaveRequest";
import Reports from "./Component/Admin/Pages/Reports";
import Settings from "./Component/Admin/Pages/Settings";
import Payroll from "./Component/Admin/Pages/Payroll";
import RequireAuth from "./Component/RequireAuth";
import React from "react";
import EmployeePanel from "./Component/EmployeePanel/EmployeePanel";
import EmployeeDashboard from "./Component/EmployeePanel/EmployeeDashboard";
import Myattendance from "./Component/EmployeePanel/Pages/Myattendance";
import Myprofile from "./Component/EmployeePanel/Pages/Myprofile";
import Payslips from "./Component/EmployeePanel/Pages/Payslips";
import Requests from "./Component/EmployeePanel/Pages/Requests";
import MySettings from "./Component/EmployeePanel/Pages/MySettings";


function App() {
  return (
    <>

    <Suspense
  fallback={
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="w-14 h-14 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-lg font-semibold text-sky-600">Loading...</p>
    </div>
  }
>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin" element={
            <RequireAuth>
              <Panel />
              </RequireAuth>
        }>
            <Route index element={<Dashboard />} />
            <Route index path="Dashboard" element={<Dashboard />} />
            <Route path="Employees" element={<Employees />} />
            <Route path="Attendance" element={<Attendance />} />
            <Route path="LeaveRequest" element={<LeaveRequest />} />
            <Route path="Reports" element={<Reports />} />
            <Route path="Settings" element={<Settings />} />
            <Route path="Performance" element={<Performance />} />
            <Route path="Payroll" element={<Payroll />} />
          </Route>
             
             <Route path="/employee/panel" element={<EmployeePanel />}>
             <Route index element={<EmployeeDashboard />} />
             <Route path="dashboard" element={<EmployeeDashboard />} />
             <Route path="myattendance" element={<Myattendance />} />
            <Route path="myprofile" element={<Myprofile />} />
            <Route path="payslips" element={<Payslips />} />
            <Route path="requests" element={<Requests/>} />
            <Route path="mysettings" element={<MySettings />} />
         </Route>

        </Routes>
      </BrowserRouter>
      </Suspense>
    </>
  );
}

export default App;
