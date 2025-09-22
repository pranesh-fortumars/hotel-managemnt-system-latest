import React, { createContext, useContext, useState } from "react";

const AppContext = createContext();
export function useApp() {
  return useContext(AppContext);
}

export function AppProvider({ children }) {
  const [inventory, setInventory] = useState([]);
  const [menu, setMenu] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [tables, setTables] = useState([]);
  const [orders, setOrders] = useState([]);
  // New: staff scheduling and attendance
  const [shifts, setShifts] = useState([]);
  const [attendance, setAttendance] = useState([]);

  const addInventory = (item) =>
    setInventory((prev) => [...prev, { ...item, id: Date.now() }]);
  const addMenuItem = (item) =>
    setMenu((prev) => [...prev, { ...item, id: Date.now() }]);
  const addEmployee = (emp) =>
    setEmployees((prev) => [...prev, { ...emp, id: Date.now() }]);
  const addTable = (t) =>
    setTables((prev) => [...prev, { ...t, id: Date.now() }]);

  const placeOrder = (order) => {
    setOrders((prev) => [...prev, { ...order, id: Date.now(), status: "queued" }]);
  };

  const assignOrdersToChefs = () => {
    const chefs = employees.filter((e) => e.role === "chef");
    if (chefs.length === 0 || orders.length === 0) return;

    // Round-robin assignment for any orders without a chefId
    let chefIdx = 0;
    setOrders((prev) =>
      prev.map((o) => {
        if (o.chefId) return o;
        const chef = chefs[chefIdx];
        chefIdx = (chefIdx + 1) % chefs.length;
        return { ...o, chefId: chef.id };
      })
    );
  };

  // New: Shifts CRUD
  const addShift = (shift) => setShifts((prev) => [...prev, shift]);
  const updateShift = (shiftId, updates) =>
    setShifts((prev) => prev.map((s) => (s.id === shiftId ? { ...s, ...updates } : s)));
  const deleteShift = (shiftId) =>
    setShifts((prev) => prev.filter((s) => s.id !== shiftId));

  // New: Attendance helpers
  const clockIn = (employeeId) => {
    const now = new Date();
    setAttendance((prev) => [
      ...prev,
      {
        id: `${employeeId}-${now.getTime()}`,
        employeeId,
        date: now.toISOString().slice(0, 10),
        clockIn: now.toISOString(),
        clockOut: null,
      },
    ]);
  };

  const clockOut = (employeeId) => {
    setAttendance((prev) => {
      const lastIdx = [...prev]
        .reverse()
        .findIndex((a) => a.employeeId === employeeId && !a.clockOut);
      if (lastIdx === -1) return prev; // no open session
      const idx = prev.length - 1 - lastIdx;
      const updated = [...prev];
      updated[idx] = { ...updated[idx], clockOut: new Date().toISOString() };
      return updated;
    });
  };

  return (
    <AppContext.Provider
      value={{
        inventory,
        menu,
        employees,
        tables,
        orders,
        shifts,
        attendance,
        addInventory,
        addMenuItem,
        addEmployee,
        addTable,
        placeOrder,
        assignOrdersToChefs,
        addShift,
        updateShift,
        deleteShift,
        clockIn,
        clockOut,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
