import React from "react";
import TableCard from "./TableCard";

export default function TablesView({ tables }) {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-gray-800">Tables Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tables.map((table) => (
          <TableCard key={table.id} table={table} />
        ))}
      </div>
    </div>
  );
}