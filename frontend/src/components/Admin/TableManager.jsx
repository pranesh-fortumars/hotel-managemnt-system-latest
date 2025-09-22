import React, { useState } from "react";

export default function TableManager() {
  const [tableNumber, setTableNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const [tables, setTables] = useState([]); // State to store a list of tables

  const handleSubmit = (e) => {
    e.preventDefault();
    if (tableNumber && capacity) {
      const newTable = {
        id: Date.now(),
        tableNumber: tableNumber,
        capacity: capacity,
      };
      setTables([...tables, newTable]);
      alert(`Table ${tableNumber} with capacity of ${capacity} added successfully!`);
      // Reset form fields
      setTableNumber("");
      setCapacity("");
    }
  };

  return (
    <div className="flex flex-col items-center p-4">
      {/* Header and Description */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Restaurant Table Manager</h2>
        <p className="text-gray-600 mt-2">
          Add and manage new seating arrangements for your restaurant.
        </p>
      </div>

      <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Card for Adding a New Table */}
        <div className="bg-white p-8 rounded-xl shadow-lg transition-transform duration-300 hover:shadow-xl">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Add a New Table</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Table Number</label>
              <input
                type="text"
                value={tableNumber}
                onChange={(e) => setTableNumber(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition duration-200"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Capacity</label>
              <input
                type="number"
                value={capacity}
                onChange={(e) => setCapacity(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition duration-200"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition transform hover:scale-105"
            >
              Add Table
            </button>
          </form>
        </div>

        {/* Card for Current Tables Overview */}
        <div className="bg-white p-8 rounded-xl shadow-lg transition-transform duration-300 hover:shadow-xl">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Current Tables Overview</h3>
          <div className="flex items-center justify-between bg-gray-100 p-4 rounded-lg">
            <span className="text-gray-600 font-medium">Total Tables:</span>
            <span className="text-3xl font-bold text-orange-600">{tables.length}</span>
          </div>
          {tables.length > 0 && (
            <div className="mt-6 space-y-2 max-h-40 overflow-y-auto">
              {tables.map((table, index) => (
                <div 
                  key={table.id} 
                  className="p-3 bg-gray-50 rounded-lg border-l-4 border-blue-600 flex justify-between items-center animate-fade-in"
                >
                  <span className="text-gray-700 font-medium">Table {table.tableNumber}</span>
                  <span className="text-sm text-gray-500">Capacity: {table.capacity}</span>
                </div>
              ))}
            </div>
          )}
          {tables.length === 0 && (
            <div className="mt-4 text-center text-gray-400 italic">No tables added yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}