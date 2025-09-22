import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthChoice from "./routes/AuthChoice";
import QrScanner from "./routes/QrScanner"; // Correctly import the new component
import AdminDashboard from "./routes/AdminDashboard";
import CustomerHome from "./routes/CustomerHome";
import EmployeeArea from "./routes/EmployeeArea";
import HallDashboard from "./routes/HallDashboard";
import KitchenDashboard from "./routes/KitchenDashboard";
import WaiterDashboard from "./routes/WaiterDashboard";
import NotFound from "./routes/NotFound";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AuthChoice />} />
        <Route path="/customer/scan" element={<QrScanner />} /> {/* New route for QR scanner */}
        <Route path="/customer" element={<CustomerHome />} />
        <Route path="/customer/:tableId" element={<CustomerHome />} /> {/* New dynamic route for customer home */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/employee" element={<EmployeeArea />} />
        <Route path="/hall" element={<HallDashboard />} />
        <Route path="/kitchen" element={<KitchenDashboard />} />
        <Route path="/waiter" element={<WaiterDashboard />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}