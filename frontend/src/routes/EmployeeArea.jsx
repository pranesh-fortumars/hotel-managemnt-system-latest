import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Shared/Header";
import { FaUserShield, FaConciergeBell, FaUtensils, FaCocktail } from "react-icons/fa"; // Add FaCocktail icon

// You can use icons from react-icons. To install: npm install react-icons
import dashboardImage from "../assets/emp-bg.jpg";

export default function EmployeeArea() {
  const navigate = useNavigate();

  // Dashboard data with the new Waiter Dashboard
  const dashboards = [
    {
      title: "Admin Dashboard",
      description: "Manage employees, inventory, menu, and tables.",
      icon: <FaUserShield className="text-4xl text-blue-600 mb-4" />,
      path: "/admin",
    },
    {
      title: "Hall Manager Dashboard",
      description: "Oversee hall operations, tables, and customer reservations.",
      icon: <FaConciergeBell className="text-4xl text-green-600 mb-4" />,
      path: "/hall",
    },
    {
      title: "Kitchen Dashboard",
      description: "Track and manage incoming food orders and chef assignments.",
      icon: <FaUtensils className="text-4xl text-yellow-600 mb-4" />,
      path: "/kitchen",
    },
    {
      title: "Waiter Dashboard",
      description: "View ready orders from the kitchen and manage table service.",
      icon: <FaCocktail className="text-4xl text-purple-600 mb-4" />,
      path: "/waiter", // New path for Waiter Dashboard
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <Header title="Employee Area" />
      <div className="container mx-auto py-12 px-4">
        {/* About Section */}
        <div className="flex flex-col lg:flex-row items-center bg-white rounded-3xl shadow-xl p-8 mb-12 animate-fade-in-up">
          <div className="lg:w-1/2 w-full mb-6 lg:mb-0 lg:pr-8">
            <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
              Welcome to the Hotel Order System
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              This portal is designed to streamline your daily tasks and enhance the efficiency of our hotel operations. From managing reservations to tracking inventory, we've made it simple for you.
            </p>
          </div>
          <div className="lg:w-1/3 w-full flex-shrink-0 overflow-hidden rounded-2xl shadow-lg">
            <img 
              src={dashboardImage} 
              alt="Hotel operations dashboard" 
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 ease-in-out" 
            />
          </div>
        </div>

        {/* Dashboard Cards Section */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-gray-800 mb-2">
            Choose Your Dashboard
          </h2>
          <p className="text-gray-600 text-lg">
            Select your role to access the tools and information you need.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dashboards.map((dashboard, index) => (
            <div
              key={index}
              onClick={() => navigate(dashboard.path)}
              className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center cursor-pointer transition-transform duration-300 ease-in-out transform hover:-translate-y-2 hover:shadow-2xl"
            >
              {dashboard.icon}
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                {dashboard.title}
              </h3>
              <p className="text-gray-500 mb-4">{dashboard.description}</p>
              <button className="w-full py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition">
                Go to Dashboard
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}