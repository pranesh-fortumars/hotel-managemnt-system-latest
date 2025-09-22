import React, { useEffect, useState } from "react";
import OrdersService from "../../services/ordersService";
import socket from "../../services/socket";

const STATUS_LABEL = {
  queued: "Queued",
  in_progress: "In Kitchen",
  ready: "Ready for Pickup",
  served: "Served",
};

export default function OrderTracker({ orderId: propOrderId }) {
  const [orderId, setOrderId] = useState(propOrderId || localStorage.getItem("last_order_id"));
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!orderId) return;
    let unsub = null;
    const load = async () => {
      setLoading(true);
      try {
        const res = await OrdersService.byId(parseInt(orderId, 10));
        setOrder(res.data || null);
      } finally {
        setLoading(false);
      }
    };

    load();
    socket.connect();
    unsub = socket.subscribe("orders:update", (payload) => {
      if (payload.id === Number(orderId)) {
        setOrder((prev) => ({ ...(prev || {}), id: payload.id, tableNumber: payload.tableNumber || prev?.tableNumber, status: payload.status || prev?.status }));
      }
    });
    return () => { if (unsub) unsub(); };
  }, [orderId]);

  if (!orderId) {
    return (
      <div className="bg-white rounded-2xl shadow p-6 text-center">
        <div className="text-gray-600">No recent order found. Complete a payment to place an order.</div>
      </div>
    );
  }

  if (loading && !order) {
    return (
      <div className="bg-white rounded-2xl shadow p-6 text-center">
        <div className="text-gray-600">Loading your order...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-white rounded-2xl shadow p-6 text-center">
        <div className="text-gray-600">Could not load order #{orderId}</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Order Tracking</h2>
      <div className="text-gray-600">Order ID: <span className="font-semibold">{order.id}</span></div>
      <div className="flex items-center gap-2">
        <span className="font-medium">Status:</span>
        <span className={`px-3 py-1 rounded-full text-sm ${
          order.status === 'ready' ? 'bg-green-100 text-green-800' :
          order.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
          order.status === 'queued' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {STATUS_LABEL[order.status] || order.status}
        </span>
      </div>
      {Array.isArray(order.items) && order.items.length > 0 && (
        <div>
          <h3 className="font-semibold text-gray-700 mb-2">Items</h3>
          <ul className="list-disc list-inside text-gray-700">
            {order.items.map((it, idx) => (
              <li key={idx}>{typeof it === 'string' ? it : it.name || JSON.stringify(it)}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
