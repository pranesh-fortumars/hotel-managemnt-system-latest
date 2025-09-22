import React, { useState } from "react";
import Header from "../components/Shared/Header";
import Sidebar from "../components/Shared/Sidebar";
import WaiterDashboardContent from "../components/Waiter/WaiterDashboardContent";
import OrderQueue from "../components/Waiter/OrderQueue";
import OrderMenu from "../components/Waiter/OrderMenu";
import TableSelector from "../components/Waiter/TableSelector";

export default function WaiterDashboard() {
  const [activeTab, setActiveTab] = useState("orders-ready");
  const [tables, setTables] = useState([
    { id: 1, name: "Table 1", status: "occupied", orders: [] },
    { id: 2, name: "Table 2", status: "empty", orders: [] },
    { id: 3, name: "Table 3", status: "occupied", orders: [] },
    { id: 4, name: "Table 4", status: "empty", orders: [] },
  ]);
  const [assignedTables, setAssignedTables] = useState([]);

  const TABS = [
    { name: "Orders Ready", id: "orders-ready" },
    { name: "Order Queue", id: "order-queue" },
    { name: "Take Order", id: "take-order" },
    { name: "My Tables", id: "myTables" },
  ];

  const handleTableUpdate = (updatedTables) => {
    setTables(updatedTables);
  };

  const handleAssignTables = (tableIds) => {
    const updatedTables = tables.map(table =>
      tableIds.includes(table.id)
        ? { ...table, status: "occupied" }
        : { ...table, status: "empty" }
    );
    setTables(updatedTables);
    setAssignedTables(tableIds);
    alert(`Tables ${tableIds.join(', ')} assigned!`);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "orders-ready":
        return <WaiterDashboardContent />;
      case "order-queue":
        return <OrderQueue waiterId={1} />;
      case "take-order":
        return <OrderMenu tables={tables} />;
      case "myTables":
        return <TableSelector tables={tables} assignedTables={assignedTables} onAssignTables={handleAssignTables} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-slate-100 flex flex-col">
      <Header title="Waiter Dashboard" userRole="waiter" />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          items={TABS.map((tab) => tab.name)}
          onSelect={(idx) => setActiveTab(TABS[idx].id)}
          activeIdx={TABS.findIndex((tab) => tab.id === activeTab)}
        />
        <main className="flex-1 p-8 bg-gray-50 dark:bg-slate-900 overflow-y-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}