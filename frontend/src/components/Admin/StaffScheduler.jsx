import React, { useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";
import { v4 as uuid } from "uuid";

export default function StaffScheduler() {
  const { employees, shifts, addShift, updateShift, deleteShift } = useApp();
  const [form, setForm] = useState({
    employeeId: "",
    date: "",
    startTime: "",
    endTime: "",
    role: "",
  });
  const [filterDate, setFilterDate] = useState("");

  const filteredShifts = useMemo(() => {
    if (!filterDate) return shifts;
    return shifts.filter((s) => s.date === filterDate);
  }, [filterDate, shifts]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.employeeId || !form.date || !form.startTime || !form.endTime) return;
    addShift({ id: uuid(), ...form });
    setForm({ employeeId: "", date: "", startTime: "", endTime: "", role: "" });
  };

  const handleStatusToggle = (shiftId, newStatus) => {
    updateShift(shiftId, { status: newStatus });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow">
        <h3 className="text-xl font-semibold mb-4">Create Shift</h3>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <select
            name="employeeId"
            value={form.employeeId}
            onChange={handleChange}
            className="border rounded p-2"
            required
          >
            <option value="">Select Employee</option>
            {employees.map((e) => (
              <option key={e.id} value={e.id}>{e.name} ({e.role})</option>
            ))}
          </select>
          <input type="date" name="date" value={form.date} onChange={handleChange} className="border rounded p-2" required />
          <input type="time" name="startTime" value={form.startTime} onChange={handleChange} className="border rounded p-2" required />
          <input type="time" name="endTime" value={form.endTime} onChange={handleChange} className="border rounded p-2" required />
          <input type="text" name="role" value={form.role} onChange={handleChange} className="border rounded p-2" placeholder="Role (optional)" />
          <div className="md:col-span-5 flex justify-end">
            <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Add Shift</button>
          </div>
        </form>
      </div>

      <div className="bg-white p-6 rounded-xl shadow space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">Shifts</h3>
          <input type="date" value={filterDate} onChange={(e) => setFilterDate(e.target.value)} className="border rounded p-2" />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left border-b">
                <th className="p-3">Employee</th>
                <th className="p-3">Date</th>
                <th className="p-3">Start</th>
                <th className="p-3">End</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredShifts.length === 0 && (
                <tr><td className="p-3 text-gray-500" colSpan={7}>No shifts</td></tr>
              )}
              {filteredShifts.map((s) => {
                const emp = employees.find((e) => e.id === s.employeeId);
                return (
                  <tr key={s.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{emp ? emp.name : "-"}</td>
                    <td className="p-3">{s.date}</td>
                    <td className="p-3">{s.startTime}</td>
                    <td className="p-3">{s.endTime}</td>
                    <td className="p-3">{s.role || emp?.role || "-"}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded text-xs ${s.status === 'scheduled' ? 'bg-blue-100 text-blue-800' : s.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' : s.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                        {s.status || 'scheduled'}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => handleStatusToggle(s.id, 'scheduled')} className="px-2 py-1 text-xs border rounded">Scheduled</button>
                        <button onClick={() => handleStatusToggle(s.id, 'in_progress')} className="px-2 py-1 text-xs border rounded">In Progress</button>
                        <button onClick={() => handleStatusToggle(s.id, 'completed')} className="px-2 py-1 text-xs border rounded">Completed</button>
                        <button onClick={() => deleteShift(s.id)} className="px-2 py-1 text-xs border rounded text-red-600">Delete</button>
                      </div>
                    </td>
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
