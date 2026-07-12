import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function EmployeePannel() {
  const [employees] = useState([]);
  const navigate = useNavigate();

  let location = useLocation();
  let email = location.state;
  console.log("Location", email);

  const menu = [
    { label: "Dashboard", path: "/employee/panel/dashboard" },
    { label: "My Profile", path: "/employee/panel/myprofile" },
    { label: "My Attendance", path: "/employee/panel/myattendance" },
    { label: "Payslips", path: "/employee/panel/payslips" },
    { label: "Requests", path: "/employee/panel/requests" },
    { label: "Settings", path: "/employee/panel/mysettings" },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <h2 className="text-2xl font-bold text-emerald-600">
          Employee Panel
        </h2>

        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="Search..."
            className="border rounded-lg px-3 py-2"
          />

          <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center">
            E
          </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-[250px_1fr] gap-6 p-6">
        <aside className="bg-white rounded-xl shadow p-5">
          <h3 className="font-semibold mb-4">Menu</h3>

          <ul className="space-y-2">
            {menu.map((m) => (
              <li
                key={m.path}
                onClick={() => navigate(m.path, {state: email})}
                className="cursor-pointer rounded-lg p-3 hover:bg-emerald-100"
              >
                {m.label}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <h3 className="font-semibold mb-3">Colleagues</h3>

            {employees.length === 0 ? (
              <p>No colleagues found</p>
            ) : (
              employees.map((emp) => (
                <div key={emp._id}>{emp.empName}</div>
              ))
            )}
          </div>
        </aside>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}