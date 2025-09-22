import React from "react";

export default function TableCard({ table }) {
  const capacityIcons = Array(table.capacity).fill(
    <span key={`cap-${table.id}-${Math.random()}`} className="h-2 w-2 bg-gray-500 rounded-full mx-0.5"></span>
  );

  return (
    <div className={`bg-white rounded-xl shadow-md p-6 flex flex-col items-center justify-between transition-all duration-300 transform hover:scale-105 ${table.isVIP ? 'border-2 border-yellow-500' : ''}`}>
      <div className="flex items-center justify-between w-full mb-2">
        <h3 className="text-xl font-bold text-gray-800">
          Table {table.number}
        </h3>
        {table.isVIP && (
          <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded-full">
            VIP
          </span>
        )}
      </div>
      <div className="flex items-center justify-center my-2">
        {capacityIcons}
      </div>
      <p className="text-gray-600 mb-1">Capacity: {table.capacity}</p>
      <span
        className={`px-4 py-1 rounded-full text-sm font-semibold transition-colors duration-300 ${
          table.status === "Available"
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }`}
      >
        {table.status}
      </span>
    </div>
  );
}