import React from "react";

export default function Sidebar({ items = [], onSelect, activeIdx, className = "" }) {
  return (
    <aside className={`bg-gradient-to-b from-gray-50 to-gray-100 dark:from-slate-800 dark:to-slate-900 shadow-xl w-64 p-6 flex flex-col rounded-r-3xl transition-all duration-300 ease-in-out transform ${className}`}>
      <nav className="flex-1">
        <ul className="space-y-4">
          {items.map((item, idx) => (
            <li key={item} className="w-full">
              <button
                onClick={() => onSelect(idx)}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-lg ${
                  activeIdx === idx
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-700 dark:bg-slate-700 dark:text-slate-100 hover:bg-gray-200 dark:hover:bg-slate-600"
                }`}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}