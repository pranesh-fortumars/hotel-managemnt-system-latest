import React from "react";

export default function ChefCard({ chef }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl">
      {/* Image Section */}
      <div className="relative w-full h-64 overflow-hidden">
        <img
          src={chef.avatar}
          alt={chef.name}
          className="w-full h-full object-cover"
        />
        {/* Wavy bottom border effect */}
        <div className="absolute bottom-0 left-0 w-full h-16 bg-white transform translate-y-1/2 rounded-full" style={{ borderTopLeftRadius: '50%', borderTopRightRadius: '50%' }}></div>
      </div>
      
      {/* Description Section */}
      <div className="relative p-6 text-center z-10">
        <h3 className="text-2xl font-bold text-gray-800">{chef.name}</h3>
        <p className="text-md text-gray-600 font-medium mb-2">{chef.specialty}</p>
        <p className="text-sm text-gray-500 italic leading-relaxed">
          {chef.description || "A dedicated professional with a passion for creating exceptional culinary experiences. Known for their unique blend of traditional techniques and modern innovation."}
        </p>
        <span
          className={`mt-4 inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
            chef.status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {chef.status}
        </span>
      </div>
    </div>
  );
}