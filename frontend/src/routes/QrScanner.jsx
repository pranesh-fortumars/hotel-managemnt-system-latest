import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function QrScanner() {
  const navigate = useNavigate();

  const handleQrScan = (tableId) => {
    // In a real app, this function would receive the tableId from the QR code scanner.
    // For this mock, we'll simulate a scan.
    
    // Simulate a successful scan and redirect
    console.log(`QR code for table ${tableId} scanned. Redirecting...`);
    navigate(`/customer/${tableId}`);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-8">
      <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-lg w-full animate-fade-in-down">
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
          Scan QR Code
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Use your device's camera to scan the QR code on your table to view the menu.
        </p>
        <div className="h-64 bg-gray-200 flex items-center justify-center rounded-lg mb-6">
          <p className="text-gray-500 font-semibold">Camera View Placeholder</p>
        </div>
        <button
          onClick={() => handleQrScan(1)} // Simulating a scan for Table 1
          className="w-full py-4 bg-green-500 text-white font-bold text-lg rounded-xl shadow-lg hover:bg-green-600 transform hover:scale-105 transition-all duration-300 ease-in-out"
        >
          Click Here!
        </button>
      </div>
    </div>
  );
}