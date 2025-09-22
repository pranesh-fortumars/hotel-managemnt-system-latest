import React from "react";
import { useApp } from "../../context/AppContext";
import { exportToCsv } from "../../utils/exportCsv";

export default function Reports() {
  const { orders, attendance, employees } = useApp();

  const exportOrders = () => {
    const rows = orders.map((o) => ({
      id: o.id,
      tableNumber: o.tableNumber,
      status: o.status,
      chefId: o.chefId || "",
      itemsCount: Array.isArray(o.items) ? o.items.length : 0,
      orderTime: o.orderTime,
      priority: o.priority || "",
    }));
    exportToCsv("orders.csv", rows);
  };

  const exportAttendance = () => {
    const rows = attendance.map((a) => ({
      id: a.id,
      employeeId: a.employeeId,
      employeeName: employees.find((e) => e.id === a.employeeId)?.name || "",
      date: a.date,
      clockIn: a.clockIn,
      clockOut: a.clockOut || "",
    }));
    exportToCsv("attendance.csv", rows);
  };

  const exportEmployees = () => {
    exportToCsv("employees.csv", employees.map((e) => ({ id: e.id, name: e.name, role: e.role })));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Reports & Export</h2>
        <p className="text-gray-600 mb-4">Download CSV snapshots of key data.</p>
        <div className="flex flex-wrap gap-3">
          <button onClick={exportOrders} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Export Orders CSV</button>
          <button onClick={exportAttendance} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Export Attendance CSV</button>
          <button onClick={exportEmployees} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">Export Employees CSV</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Quick Stats</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded bg-gray-50">
            <div className="text-xs text-gray-500">Total Orders</div>
            <div className="text-2xl font-bold text-gray-800">{orders.length}</div>
          </div>
          <div className="p-4 rounded bg-gray-50">
            <div className="text-xs text-gray-500">Employees</div>
            <div className="text-2xl font-bold text-gray-800">{employees.length}</div>
          </div>
          <div className="p-4 rounded bg-gray-50">
            <div className="text-xs text-gray-500">Attendance Records</div>
            <div className="text-2xl font-bold text-gray-800">{attendance.length}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
