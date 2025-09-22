import React from "react";

export default function ReservationList({ reservations }) {
  // Filter reservations into two categories
  const vipReservations = reservations.filter(res => res.isVIP);
  const publicReservations = reservations.filter(res => !res.isVIP);

  const renderReservationCards = (list) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {list.map((res) => (
        <div key={res.id} className={`p-4 rounded-lg shadow-sm transition-all duration-300 transform hover:translate-y-[-2px] ${res.isVIP ? 'bg-yellow-50 border border-yellow-300' : 'bg-gray-50 border border-gray-200'}`}>
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-gray-800">{res.name}</p>
            {res.isVIP && <span className="text-xs font-bold text-yellow-700 bg-yellow-200 px-2 py-1 rounded-full">VIP</span>}
          </div>
          <p className="text-sm text-gray-600">Date: {res.date}</p>
          <p className="text-sm text-gray-600">Time: {res.time}</p>
          <p className="text-sm text-gray-600">Party of {res.people}</p>
          {res.message && <p className="text-xs text-gray-500 mt-2 italic">"{res.message}"</p>}
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">VIP Reservations</h3>
        {vipReservations.length > 0 ? (
          renderReservationCards(vipReservations)
        ) : (
          <p className="text-gray-500 text-center">No VIP reservations at this time.</p>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Public Reservations</h3>
        {publicReservations.length > 0 ? (
          renderReservationCards(publicReservations)
        ) : (
          <p className="text-gray-500 text-center">No public reservations at this time.</p>
        )}
      </div>
    </div>
  );
}