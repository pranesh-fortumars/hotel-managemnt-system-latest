import React, { useState } from 'react';

export default function TableSelector({ tables, assignedTables, onAssignTables }) {
  const [selectedTables, setSelectedTables] = useState(assignedTables);

  const handleCheckboxChange = (tableId) => {
    setSelectedTables(prevSelected =>
      prevSelected.includes(tableId)
        ? prevSelected.filter(id => id !== tableId)
        : [...prevSelected, tableId]
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 space-y-4 animate-fade-in-up">
      <h3 className="text-xl font-bold text-gray-700">Assign Tables to Myself</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {tables.map(table => (
          <div key={table.id} className={`flex flex-col items-center justify-center p-4 rounded-lg shadow-sm cursor-pointer transition-colors duration-200 transform hover:scale-[1.05] ${
            selectedTables.includes(table.id) ? 'bg-blue-100 border-2 border-blue-500' : 'bg-gray-100 border-2 border-transparent'
          }`}>
            <input
              type="checkbox"
              id={`table-${table.id}`}
              checked={selectedTables.includes(table.id)}
              onChange={() => handleCheckboxChange(table.id)}
              className="form-checkbox h-5 w-5 text-blue-600 rounded"
            />
            <label htmlFor={`table-${table.id}`} className="mt-2 text-center text-gray-800 font-semibold">{table.name}</label>
            <p className="text-xs text-gray-500 uppercase">{table.status}</p>
          </div>
        ))}
      </div>
      <button
        onClick={() => onAssignTables(selectedTables)}
        className="w-full mt-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Confirm Table Assignments
      </button>
    </div>
  );
}