import React from "react";
import { useNavigate } from "react-router-dom";
import loginImage from "../assets/login.jpg";

export default function AuthChoice() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-slate-100 p-8">
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden max-w-5xl w-full flex flex-col lg:flex-row animate-fade-in-down">
        {/* Left Side: Welcome Content with Subtle Gradient */}
        <div className="lg:w-1/2 w-full p-10 flex flex-col justify-center text-center lg:text-left bg-gradient-to-br from-gray-50 to-gray-100 dark:from-slate-700 dark:to-slate-800">
          <h2 className="text-4xl font-extrabold text-gray-800 dark:text-slate-100 mb-4 animate-slide-in-left">
            Welcome! 👋
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-6 animate-slide-in-left animation-delay-300">
            Your seamless hotel experience begins here. Choose your role to access your personalized portal and manage your tasks or orders.
          </p>
          <div className="mt-6 flex justify-center">
            <img 
              src={loginImage} 
              alt="Hotel illustration" 
              className="w-full h-auto object-contain transform hover:scale-105 transition-transform duration-500 ease-in-out" 
            />
          </div>
        </div>

        {/* Right Side: Login Options */}
        <div className="lg:w-1/2 w-full p-10 flex flex-col items-center justify-center">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-slate-100 mb-8 text-center animate-fade-in">
            Login As
          </h2>
          <div className="w-full space-y-6">
            <button
              onClick={() => navigate("/employee")}
              className="w-full py-4 bg-blue-600 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 ease-in-out"
            >
              Employee
            </button>
            <button
              onClick={() => navigate("/customer/scan")}
              className="w-full py-4 bg-green-500 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-green-600 transform hover:scale-105 transition-all duration-300 ease-in-out"
            >
              Customer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}