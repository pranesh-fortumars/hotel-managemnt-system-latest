import api from "./api";

const MOCK = import.meta?.env?.VITE_MOCK_API === "true";

let mockEmployees = [
  { id: 1, name: "Elsa", role: "chef" },
  { id: 2, name: "Bhat", role: "chef" },
  { id: 3, name: "Priya", role: "waiter" },
  { id: 4, name: "Rohan", role: "waiter" },
];

let mockShifts = [
  { id: "s1", employeeId: 3, date: new Date().toISOString().slice(0, 10), startTime: "10:00", endTime: "18:00", role: "waiter", status: "scheduled" },
  { id: "s2", employeeId: 4, date: new Date().toISOString().slice(0, 10), startTime: "14:00", endTime: "22:00", role: "waiter", status: "scheduled" },
];

let mockAttendance = [];

export const StaffService = {
  // Employees
  async listEmployees() {
    if (MOCK) return { data: mockEmployees };
    return api.get("/employees");
  },

  async createEmployee(emp) {
    if (MOCK) {
      const e = { id: Date.now(), ...emp };
      mockEmployees.push(e);
      return { data: e };
    }
    return api.post("/employees", emp);
  },

  // Shifts
  async listShifts(params = {}) {
    if (MOCK) {
      let data = [...mockShifts];
      if (params.date) data = data.filter((s) => s.date === params.date);
      return { data };
    }
    return api.get("/shifts", { params });
  },

  async createShift(shift) {
    if (MOCK) {
      const s = { id: `s${Date.now()}` , status: "scheduled", ...shift };
      mockShifts.push(s);
      return { data: s };
    }
    return api.post("/shifts", shift);
  },

  async updateShift(id, updates) {
    if (MOCK) {
      mockShifts = mockShifts.map((s) => (s.id === id ? { ...s, ...updates } : s));
      return { data: mockShifts.find((s) => s.id === id) };
    }
    return api.patch(`/shifts/${id}`, updates);
  },

  async deleteShift(id) {
    if (MOCK) {
      mockShifts = mockShifts.filter((s) => s.id !== id);
      return { data: { ok: true } };
    }
    return api.delete(`/shifts/${id}`);
  },

  // Attendance
  async listAttendance(params = {}) {
    if (MOCK) {
      let data = [...mockAttendance];
      if (params.date) data = data.filter((a) => a.date === params.date);
      if (params.employeeId) data = data.filter((a) => a.employeeId === params.employeeId);
      return { data };
    }
    return api.get("/attendance", { params });
  },

  async clockIn(employeeId) {
    if (MOCK) {
      const now = new Date();
      const rec = {
        id: `${employeeId}-${now.getTime()}`,
        employeeId,
        date: now.toISOString().slice(0, 10),
        clockIn: now.toISOString(),
        clockOut: null,
      };
      mockAttendance.push(rec);
      return { data: rec };
    }
    return api.post(`/attendance/${employeeId}/clock-in`);
  },

  async clockOut(employeeId) {
    if (MOCK) {
      const open = [...mockAttendance].reverse().find((a) => a.employeeId === employeeId && !a.clockOut);
      if (!open) return { data: null };
      open.clockOut = new Date().toISOString();
      return { data: open };
    }
    return api.post(`/attendance/${employeeId}/clock-out`);
  },
};

export default StaffService;
