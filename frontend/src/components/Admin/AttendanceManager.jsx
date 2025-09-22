import React, { useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";

export default function AttendanceManager() {
  const { employees, attendance, clockIn, clockOut } = useApp();
  const [filterDate, setFilterDate] = useState("");
  const [filterEmployee, setFilterEmployee] = useState("");

  const filtered = useMemo(() => {
    return attendance.filter((a) => {
      const okDate = filterDate ? a.date === filterDate : true;
      const okEmp = filterEmployee ? a.employeeId === filterEmployee : true;
      return okDate && okEmp;
    });
  }, [attendance, filterDate, filterEmployee]);

  const totalHours = (clockInTs, clockOutTs) => {
    if (!clockInTs || !clockOutTs) return 0;
    const start = new Date(clockInTs).getTime();
    const end = new Date(clockOutTs).getTime();
    return Math.max(0, ((end - start) / 3600000)).toFixed(2);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        <h3 className="text-xl font-semibold">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <select value={filterEmployee} onChange={(e) => setFilterEmployee(e.target.value)} className="border rounded p-2">
            <option value="">Select Employee</option>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>{e.name} ({e.role})</option>
            ))}
          </select>
          <button
            onClick={() => filterEmployee && clockIn(filterEmployee)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Clock In
          </button>
          <button
            onClick={() => filterEmployee && clockOut(filterEmployee)}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Clock Out
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Attendance Records</h3>
          <input type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} className="border rounded p-2" />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="p-3">Employee</th>
                <th className="p-3">Date</th>
                <th className="p-3">Clock In</th>
                <th className="p-3">Clock Out</th>
                <th className="p-3">Hours</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td className="p-3 text-gray-500" colSpan={5}>No attendance records</td></tr>
              )}
              {filtered.map((a) => {
                const emp = employees.find((e) => e.id === a.employeeId);
                return (
                  <tr key={a.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{emp ? emp.name : a.employeeId}</td>
                    <td className="p-3">{a.date}</td>
                    <td className="p-3">{a.clockIn ? new Date(a.clockIn).toLocaleTimeString() : '-'}</td>
                    <td className="p-3">{a.clockOut ? new Date(a.clockOut).toLocaleTimeString() : '-'}</td>
                    <td className="p-3">{totalHours(a.clockIn, a.clockOut)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
