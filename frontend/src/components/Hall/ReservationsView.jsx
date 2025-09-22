import React from "react";
import ReservationForm from "./ReservationForm";
import ReservationList from "./ReservationList";
import { v4 as uuidv4 } from 'uuid';

export default function ReservationsView({ reservations, onAddReservation }) {
  const handleFormSubmit = (formData) => {
    const newReservation = {
      id: uuidv4(),
      ...formData,
      timestamp: new Date().toISOString(),
    };
    onAddReservation(newReservation);
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-gray-800">Reservations Management</h2>
      <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
        <div className="md:w-1/2 w-full flex justify-center items-center">
          <img 
            src="/src/assets/Table.jpg" 
            alt="A beautifully set table" 
            className="rounded-xl shadow-lg w-full h-80 object-cover"
          />
        </div>
        <div className="md:w-1/2 w-full space-y-4">
          <h3 className="text-2xl font-semibold text-gray-700 text-center">Book a Table</h3>
          <p className="text-gray-500 text-center">Fill out the form below to reserve a table. VIP reservations are given top priority.</p>
          <ReservationForm onSubmit={handleFormSubmit} />
        </div>
      </div>
      
      <ReservationList reservations={reservations} />
    </div>
  );
}