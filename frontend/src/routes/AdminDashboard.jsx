import React, { useState } from "react";
import AddEmployee from "../components/Admin/AddEmployee.jsx";
import AddInventory from "../components/Admin/AddInventory.jsx";
import AddMenuItem from "../components/Admin/AddMenuItem.jsx";
import TableManager from "../components/Admin/TableManager.jsx";
import StaffScheduler from "../components/Admin/StaffScheduler.jsx";
import AttendanceManager from "../components/Admin/AttendanceManager.jsx";
import Reports from "../components/Admin/Reports.jsx";
import Header from "../components/Shared/Header";
import Sidebar from "../components/Shared/Sidebar";

// Added descriptions and icons for each tab
const TABS = [
  {
    name: "Add Employee",
    component: <AddEmployee />,
    description: "Manage your team members and their roles.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
      </svg>
    ),
  },
  {
    name: "Add Inventory",
    component: <AddInventory />,
    description: "Keep track of your stock and add new ingredients.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10.125 16.5h3.75m-3.75 0L10.5 14.25m3.75 2.25L13.5 14.25m-6.75 0h6.75" />
      </svg>
    ),
  },
  {
    name: "Add Menu Item",
    component: <AddMenuItem />,
    description: "Update your menu with new dishes and specials.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75l3 3m0 0l3-3m-3 3v2.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    name: "Table Manager",
    component: <TableManager />,
    description: "Add or manage the seating layout of your restaurant.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 012.246 2.118v6.536a2.25 2.25 0 01-2.246 2.118H2.25V13.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21.75V13.5a2.25 2.25 0 012.246-2.118h.09a2.25 2.25 0 012.246 2.118v8.25" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 13.5h-3.86a2.25 2.25 0 01-2.246-2.118v-6.536a2.25 2.25 0 012.246-2.118h3.86V13.5z" />
      </svg>
    ),
  },
  {
    name: "Staff Scheduling",
    component: <StaffScheduler />,
    description: "Create and manage staff shifts.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.75c-4.556 0-8.25 3.694-8.25 8.25s3.694 8.25 8.25 8.25 8.25-3.694 8.25-8.25S16.556 3.75 12 3.75z" />
      </svg>
    ),
  },
  {
    name: "Attendance",
    component: <AttendanceManager />,
    description: "Track staff attendance and hours.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
    ),
  },
  {
    name: "Reports",
    component: <Reports />,
    description: "Export Orders, Attendance and Employees as CSV and see quick stats.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75h12.75l3.75 3.75V20.25a.75.75 0 01-.75.75H3.75a.75.75 0 01-.75-.75V4.5a.75.75 0 01.75-.75z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 12h9M7.5 15.75h9M7.5 8.25h6" />
      </svg>
    ),
  },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-slate-100 flex flex-col">
      <Header title="Admin Dashboard" userRole="admin" />
      <div className="flex flex-1">
        <div className="w-64 bg-white dark:bg-slate-800 text-gray-800 dark:text-slate-100 p-4 space-y-4 shadow-lg">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Admin Dashboard</h2>
          {TABS.map((tab, index) => (
            <button
              key={tab.name}
              onClick={() => setActiveTab(index)}
              className={`w-full flex items-center p-3 rounded-lg transition-colors duration-200 ${
                activeTab === index
                  ? "bg-blue-600 text-white shadow-lg"
                  : "hover:bg-gray-200 dark:hover:bg-slate-700 hover:text-blue-600 text-gray-600 dark:text-slate-200"
              }`}
            >
              <span className="mr-3">{tab.icon}</span>
              <span className="font-medium">{tab.name}</span>
            </button>
          ))}
        </div>
        <main className="flex-1 p-8 bg-gray-100 dark:bg-slate-900">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 transition-transform duration-500 ease-in-out transform">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {TABS[activeTab].name}
            </h1>
            <p className="text-gray-600 mb-8">{TABS[activeTab].description}</p>
            <div>{TABS[activeTab].component}</div>
          </div>
        </main>
      </div>
    </div>
  );
}