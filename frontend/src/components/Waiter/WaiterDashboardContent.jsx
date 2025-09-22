import React, { useState, useEffect } from "react";

export default function WaiterDashboardContent() {
  const [readyOrders, setReadyOrders] = useState([]);

  useEffect(() => {
    const mockReadyOrders = [
      { id: 1, dish: "Pizza Margherita", tableId: 1 },
      { id: 2, dish: "Pasta", tableId: 3 },
    ];
    setReadyOrders(mockReadyOrders);
  }, []);

  const handleServeOrder = (orderId) => {
    setReadyOrders(prevOrders => prevOrders.filter(order => order.id !== orderId));
    alert("Order marked as served!");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800">Orders Ready</h2>
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold mb-4 text-gray-700">Ready for Service</h3>
        {readyOrders.length > 0 ? (
          <div className="space-y-4">
            {readyOrders.map((order) => (
              <div key={order.id} className="bg-green-50 p-4 rounded-lg shadow-sm flex justify-between items-center transition-transform duration-300 transform hover:scale-[1.02]">
                <div>
                  <p className="font-semibold text-green-700">Order #{order.id}: {order.dish}</p>
                  <p className="text-sm text-gray-500">Table: {order.tableId}</p>
                </div>
                <button
                  onClick={() => handleServeOrder(order.id)}
                  className="px-4 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition"
                >
                  Mark as Served
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4">No orders are ready at the moment.</p>
        )}
      </div>
    </div>
  );
}