import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header({ title, userRole }) {
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    // Default to dark when no saved theme
    return true;
  });
  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);
  const renderNavLinks = () => {
    switch (userRole) {
      case "admin":
        return (
          <>
            <li className="hover:text-blue-600 cursor-pointer transition" onClick={() => navigate("/customer")}>Customer</li>
            <li className="hover:text-blue-600 cursor-pointer transition" onClick={() => navigate("/admin")}>Admin</li>
            <li className="hover:text-blue-600 cursor-pointer transition" onClick={() => navigate("/hall")}>Hall</li>
            <li className="hover:text-blue-600 cursor-pointer transition" onClick={() => navigate("/kitchen")}>Kitchen</li>
            <li className="hover:text-blue-600 cursor-pointer transition" onClick={() => navigate("/waiter")}>Waiter</li>
            <li className="hover:text-blue-600 cursor-pointer transition" onClick={() => navigate("/employee")}>Employee</li>
          </>
        );
      case "hall":
        return (
          <li className="hover:text-blue-600 cursor-pointer transition" onClick={() => navigate("/hall")}>Hall</li>
        );
      case "kitchen":
        return (
          <li className="hover:text-blue-600 cursor-pointer transition" onClick={() => navigate("/kitchen")}>Kitchen</li>
        );
      case "waiter":
        return (
          <li className="hover:text-blue-600 cursor-pointer transition" onClick={() => navigate("/waiter")}>Waiter</li>
        );
      default:
        return null;
    }
  };

  return (
    <header className="bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 dark:from-slate-900 dark:to-slate-800 dark:text-slate-100 py-4 shadow-md sticky top-0 z-40">
      <div className="container mx-auto flex justify-between items-center px-4">
        <h1
          className="text-2xl font-bold tracking-wide cursor-pointer"
          onClick={() => navigate("/")}
        >
          {title || "Hotel Management"}
        </h1>
        <nav>
          <ul className="flex space-x-4 md:space-x-6 font-semibold items-center">
            {renderNavLinks()}
            <li
              className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition"
              onClick={() => navigate("/")}
            >
              Logout
            </li>
            <li>
              <button
                onClick={() => setDark((d) => !d)}
                className="px-3 py-1 rounded border border-gray-300 dark:border-slate-600 text-sm hover:bg-gray-100 dark:hover:bg-slate-700"
                title="Toggle theme"
              >
                {dark ? "🌙 Dark" : "☀️ Light"}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}