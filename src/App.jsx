import Login from "./Component/Login-page/Login";
import Signup from "./Component/Signup-page/Signup";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Panel from "./Component/Admin/Panel";
import Dashboard from "./Component/Admin/Dashboard";
import Employees from "./Component/Admin/Pages/Employees";
import Attendance from "./Component/Admin/Pages/Attendance";
import Performance from "./Component/Admin/Pages/Performance";
import LeaveRequest from "./Component/Admin/Pages/LeaveRequest";
import Reports from "./Component/Admin/Pages/Reports";
import Settings from "./Component/Admin/Pages/Settings";
import Payroll from "./Component/Admin/Pages/Payroll";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<Navigate to="/login" replace />} /> */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/admin" element={<Panel />}>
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
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
