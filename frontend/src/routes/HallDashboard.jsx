import React, { useState } from "react";
import Header from "../components/Shared/Header";
import Sidebar from "../components/Shared/Sidebar";
import TablesView from "../components/Hall/TablesView";
import ReservationsView from "../components/Hall/ReservationsView";

const initialTables = [
  { id: 1, number: 1, capacity: 4, status: "Available", isVIP: false },
  { id: 2, number: 2, capacity: 2, status: "Occupied", isVIP: false },
  { id: 3, number: 3, capacity: 6, status: "Available", isVIP: true },
  { id: 4, number: 4, capacity: 8, status: "Available", isVIP: false },
  { id: 5, number: 5, capacity: 4, status: "Occupied", isVIP: true },
  { id: 6, number: 6, capacity: 2, status: "Available", isVIP: false },
  { id: 7, number: 7, capacity: 10, status: "Available", isVIP: true },
];

const TABS = [
  { name: "Tables", id: "tables" },
  { name: "Reservations", id: "reservations" },
];

export default function HallDashboard() {
  const [activeTab, setActiveTab] = useState("tables");
  const [tables, setTables] = useState(initialTables);
  const [reservations, setReservations] = useState([]);

  const handleAddReservation = (newReservation) => {
    const updatedReservations = [...reservations, newReservation].sort((a, b) => {
      return (b.isVIP ? 1 : 0) - (a.isVIP ? 1 : 0);
    });
    setReservations(updatedReservations);
  };

  const renderContent = () => {
    switch (activeTab) {
      case "tables":
        return <TablesView tables={tables} />;
      case "reservations":
        return <ReservationsView reservations={reservations} onAddReservation={handleAddReservation} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-800 dark:text-slate-100 flex flex-col">
      <Header title="Hall Dashboard" userRole="hall" />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          items={TABS.map(tab => tab.name)}
          onSelect={(idx) => setActiveTab(TABS[idx].id)}
          activeIdx={TABS.findIndex(tab => tab.id === activeTab)}
        />
        <main className="flex-1 p-8 overflow-y-auto bg-gray-50 dark:bg-slate-900">
          <div className="w-full max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}