import React, { useState, useEffect } from "react";
import Header from "../components/Shared/Header";
import Sidebar from "../components/Shared/Sidebar";
import ChefCard from "../components/Kitchen/ChefCard";
import OrderList from "../components/Kitchen/OrderList";
import LiveKitchenDisplay from "../components/Kitchen/LiveKitchenDisplay";
import loadBalancer from "../utils/loadBalancer";

// Import chef images
import chef1Img from "../assets/Chefs/chef1.jpg";
import chef2Img from "../assets/Chefs/chef2.jpg";

const chefsData = [
  { name: "Elsa", specialty: "Italian", status: "Active", avatar: chef1Img },
  { name: "Bhat", specialty: "Indian", status: "Active", avatar: chef2Img },
];

const mockOrders = [
  { id: 1, dish: "Margherita Pizza", prepTime: 15, status: 'pending' },
  { id: 2, dish: "Chicken Tikka Masala", prepTime: 20, status: 'pending' },
  { id: 3, dish: "Classic Burger", prepTime: 10, status: 'pending' },
  { id: 4, dish: "Brownie with Icecream", prepTime: 5, status: 'pending' },
  { id: 5, dish: "Pasta", prepTime: 18, status: 'pending' },
  { id: 6, dish: "Naan ", prepTime: 7, status: 'pending' },
];

export default function KitchenDashboard() {
  const [activeTab, setActiveTab] = useState(0);
  const [unassignedOrders, setUnassignedOrders] = useState(mockOrders);
  const [assignedOrders, setAssignedOrders] = useState([]);

  const handleLoadBalance = () => {
    if (unassignedOrders.length === 0) return;

    const newAssignments = loadBalancer(chefsData, unassignedOrders);
    
    const assignmentsWithTime = newAssignments.map(assignment => ({
      ...assignment,
      completionTime: Date.now() + assignment.order.prepTime * 1000
    }));

    setAssignedOrders(prevAssignments => [...prevAssignments, ...assignmentsWithTime]);
    setUnassignedOrders([]);
  };

  const TABS = [
    {
      name: "Chefs",
      component: (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in">
          {chefsData.map((chef, idx) => (
            <ChefCard key={idx} chef={chef} />
          ))}
        </div>
      ),
    },
    {
      name: "Live Display",
      component: (
        <LiveKitchenDisplay />
      ),
    },
    {
      name: "Orders",
      component: (
        <OrderList
          unassignedOrders={unassignedOrders}
          assignedOrders={assignedOrders}
          onLoadBalance={handleLoadBalance}
        />
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-800 dark:text-slate-100">
      <Header title="Kitchen Dashboard" userRole="kitchen" />
      <div className="flex h-[calc(100vh-64px)]">
        <Sidebar
          items={TABS.map((tab) => tab.name)}
          onSelect={setActiveTab}
          activeIdx={activeTab}
          className="h-full"
        />
        <main className="flex-1 p-8 overflow-y-auto bg-gray-50 dark:bg-slate-900">
          <div className="w-full max-w-5xl mx-auto">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow p-6">
              {TABS[activeTab].component}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}