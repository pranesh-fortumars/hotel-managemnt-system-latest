import React, { useState, useEffect } from "react";
import { FaClock, FaExclamationTriangle, FaStar, FaCheck, FaPlay } from "react-icons/fa";
import OrdersService from "../../services/ordersService";
import socket from "../../services/socket";

const PRIORITY_LEVELS = {
  LOW: { value: 1, label: "Low", color: "bg-green-100 text-green-800", icon: FaClock },
  NORMAL: { value: 2, label: "Normal", color: "bg-blue-100 text-blue-800", icon: FaClock },
  HIGH: { value: 3, label: "High", color: "bg-orange-100 text-orange-800", icon: FaExclamationTriangle },
  VIP: { value: 4, label: "VIP", color: "bg-purple-100 text-purple-800", icon: FaStar },
  URGENT: { value: 5, label: "Urgent", color: "bg-red-100 text-red-800", icon: FaExclamationTriangle }
};

const ORDER_STATUS = {
  PENDING: "pending",
  IN_PROGRESS: "in_progress", 
  READY: "ready",
  SERVED: "served"
};

export default function OrderQueue({ waiterId }) {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("priority");

  // Load orders via service and subscribe to live updates
  useEffect(() => {
    let unsub = null;
    const load = async () => {
      const res = await OrdersService.list();
      const mapped = (res.data || []).map((o) => ({
        id: o.id,
        tableNumber: o.tableNumber,
        items: o.items || [],
        // map simple string priorities to local levels
        priority: (
          o.priority === 'VIP' ? PRIORITY_LEVELS.VIP :
          o.priority === 'URGENT' ? PRIORITY_LEVELS.URGENT :
          o.priority === 'HIGH' ? PRIORITY_LEVELS.HIGH :
          o.priority === 'LOW' ? PRIORITY_LEVELS.LOW : PRIORITY_LEVELS.NORMAL
        ),
        status: o.status || ORDER_STATUS.PENDING,
        orderTime: new Date(o.orderTime || Date.now()),
        estimatedTime: o.estimatedTime || 10,
        customerName: o.customerName || 'Guest',
        specialRequests: o.specialRequests || '',
        waitTime: Math.max(0, Math.round((Date.now() - (o.orderTime || Date.now())) / 60000)),
      }));
      setOrders(mapped);
    };
    load();
    socket.connect();
    unsub = socket.subscribe('orders:update', (payload) => {
      // update order or add new
      setOrders((prev) => {
        const exists = prev.find((p) => p.id === payload.id);
        const priority = (
          payload.priority === 'VIP' ? PRIORITY_LEVELS.VIP :
          payload.priority === 'URGENT' ? PRIORITY_LEVELS.URGENT :
          payload.priority === 'HIGH' ? PRIORITY_LEVELS.HIGH :
          payload.priority === 'LOW' ? PRIORITY_LEVELS.LOW : PRIORITY_LEVELS.NORMAL
        );
        if (exists) {
          return prev.map((p) => p.id === payload.id ? { ...p, status: payload.status || p.status, priority } : p);
        }
        return [
          ...prev,
          {
            id: payload.id,
            tableNumber: payload.tableNumber,
            items: [],
            priority,
            status: payload.status || ORDER_STATUS.PENDING,
            orderTime: new Date(),
            estimatedTime: 10,
            customerName: 'Guest',
            specialRequests: '',
            waitTime: 0,
          }
        ];
      });
    });
    return () => {
      if (unsub) unsub();
    };
  }, []);

  const sortOrders = (orders) => {
    return [...orders].sort((a, b) => {
      if (sortBy === "priority") {
        if (a.priority.value !== b.priority.value) {
          return b.priority.value - a.priority.value; // Higher priority first
        }
        return a.waitTime - b.waitTime; // Then by wait time
      } else if (sortBy === "time") {
        return a.orderTime - b.orderTime; // Oldest first
      } else if (sortBy === "table") {
        return a.tableNumber - b.tableNumber;
      }
      return 0;
    });
  };

  const filterOrders = (orders) => {
    if (filter === "all") return orders;
    return orders.filter(order => order.status === filter);
  };

  const handleStatusChange = (orderId, newStatus) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const handleStartOrder = async (orderId) => {
    await OrdersService.updateStatus(orderId, ORDER_STATUS.IN_PROGRESS);
    handleStatusChange(orderId, ORDER_STATUS.IN_PROGRESS);
  };

  const handleCompleteOrder = async (orderId) => {
    await OrdersService.updateStatus(orderId, ORDER_STATUS.SERVED);
    handleStatusChange(orderId, ORDER_STATUS.SERVED);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case ORDER_STATUS.PENDING: return "bg-yellow-100 text-yellow-800";
      case ORDER_STATUS.IN_PROGRESS: return "bg-blue-100 text-blue-800";
      case ORDER_STATUS.READY: return "bg-green-100 text-green-800";
      case ORDER_STATUS.SERVED: return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getWaitTimeColor = (waitTime) => {
    if (waitTime > 30) return "text-red-600";
    if (waitTime > 20) return "text-orange-600";
    if (waitTime > 10) return "text-yellow-600";
    return "text-green-600";
  };

  const filteredAndSortedOrders = sortOrders(filterOrders(orders));

  return (
    <div className="space-y-6">
      {/* Header with Controls */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h2 className="text-2xl font-bold text-gray-800">Order Queue</h2>
          
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Filter Controls */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Filter:</label>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Orders</option>
                <option value={ORDER_STATUS.PENDING}>Pending</option>
                <option value={ORDER_STATUS.IN_PROGRESS}>In Progress</option>
                <option value={ORDER_STATUS.READY}>Ready</option>
                <option value={ORDER_STATUS.SERVED}>Served</option>
              </select>
            </div>

            {/* Sort Controls */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Sort by:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="priority">Priority</option>
                <option value="time">Order Time</option>
                <option value="table">Table Number</option>
              </select>
            </div>
          </div>
        </div>

        {/* Queue Statistics */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-yellow-50 p-3 rounded-lg">
            <div className="text-sm text-yellow-600">Pending</div>
            <div className="text-xl font-bold text-yellow-800">
              {orders.filter(o => o.status === ORDER_STATUS.PENDING).length}
            </div>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="text-sm text-blue-600">In Progress</div>
            <div className="text-xl font-bold text-blue-800">
              {orders.filter(o => o.status === ORDER_STATUS.IN_PROGRESS).length}
            </div>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-sm text-green-600">Ready</div>
            <div className="text-xl font-bold text-green-800">
              {orders.filter(o => o.status === ORDER_STATUS.READY).length}
            </div>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <div className="text-sm text-purple-600">VIP Orders</div>
            <div className="text-xl font-bold text-purple-800">
              {orders.filter(o => o.priority === PRIORITY_LEVELS.VIP).length}
            </div>
          </div>
        </div>
      </div>

      {/* Order Cards */}
      <div className="space-y-4">
        {filteredAndSortedOrders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <div className="text-gray-400 text-lg">No orders found</div>
          </div>
        ) : (
          filteredAndSortedOrders.map((order) => {
            const PriorityIcon = order.priority.icon;
            return (
              <div
                key={order.id}
                className={`bg-white rounded-lg shadow-sm border-l-4 ${
                  order.priority === PRIORITY_LEVELS.VIP ? 'border-purple-500' :
                  order.priority === PRIORITY_LEVELS.URGENT ? 'border-red-500' :
                  order.priority === PRIORITY_LEVELS.HIGH ? 'border-orange-500' :
                  'border-blue-500'
                } hover:shadow-md transition-shadow duration-200`}
              >
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    {/* Order Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xl font-bold text-gray-800">
                          Table {order.tableNumber}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${order.priority.color}`}>
                          <PriorityIcon className="inline w-3 h-3 mr-1" />
                          {order.priority.label}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="text-sm text-gray-600 mb-2">
                        <strong>Customer:</strong> {order.customerName}
                      </div>
                      
                      <div className="text-sm text-gray-800 mb-2">
                        <strong>Items:</strong> {order.items.join(", ")}
                      </div>
                      
                      {order.specialRequests && (
                        <div className="text-sm text-orange-600 mb-2">
                          <strong>Special Requests:</strong> {order.specialRequests}
                        </div>
                      )}
                      
                      <div className="flex items-center gap-4 text-sm">
                        <span className={`font-medium ${getWaitTimeColor(order.waitTime)}`}>
                          Wait Time: {order.waitTime}m
                        </span>
                        <span className="text-gray-600">
                          ETA: {order.estimatedTime}m
                        </span>
                        <span className="text-gray-600">
                          Ordered: {order.orderTime.toLocaleTimeString()}
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-2">
                      {order.status === ORDER_STATUS.PENDING && (
                        <button
                          onClick={() => handleStartOrder(order.id)}
                          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center gap-2"
                        >
                          <FaPlay className="w-3 h-3" />
                          Start Order
                        </button>
                      )}
                      
                      {order.status === ORDER_STATUS.READY && (
                        <button
                          onClick={() => handleCompleteOrder(order.id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center gap-2"
                        >
                          <FaCheck className="w-3 h-3" />
                          Mark Served
                        </button>
                      )}
                      
                      {order.status === ORDER_STATUS.IN_PROGRESS && (
                        <div className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg text-center">
                          In Kitchen
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
