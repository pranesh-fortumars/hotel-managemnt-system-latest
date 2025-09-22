import React, { useState, useEffect, useRef } from "react";
import { FaClock, FaFire, FaCheck, FaExclamationTriangle, FaPlay, FaPause } from "react-icons/fa";

const ORDER_STATUS = {
  QUEUED: "queued",
  PREPARING: "preparing", 
  READY: "ready",
  SERVED: "served"
};

const PRIORITY_LEVELS = {
  LOW: { value: 1, label: "Low", color: "bg-green-100 text-green-800" },
  NORMAL: { value: 2, label: "Normal", color: "bg-blue-100 text-blue-800" },
  HIGH: { value: 3, label: "High", color: "bg-orange-100 text-orange-800" },
  VIP: { value: 4, label: "VIP", color: "bg-purple-100 text-purple-800" },
  URGENT: { value: 5, label: "Urgent", color: "bg-red-100 text-red-800" }
};

export default function LiveKitchenDisplay() {
  const [orders, setOrders] = useState([]);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedChef, setSelectedChef] = useState("all");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioRef = useRef(null);

  // Mock chefs data
  const chefs = [
    { id: 1, name: "Chef Elsa", specialty: "Italian", status: "active" },
    { id: 2, name: "Chef Bhat", specialty: "Indian", status: "active" },
    { id: 3, name: "Chef Marco", specialty: "Continental", status: "active" }
  ];

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Mock data with real-time updates
  useEffect(() => {
    const mockOrders = [
      {
        id: 1,
        orderNumber: "ORD-001",
        tableNumber: 5,
        items: [
          { name: "Margherita Pizza", quantity: 1, prepTime: 15, status: ORDER_STATUS.PREPARING },
          { name: "Caesar Salad", quantity: 1, prepTime: 8, status: ORDER_STATUS.READY }
        ],
        priority: PRIORITY_LEVELS.VIP,
        chefId: 1,
        orderTime: new Date(Date.now() - 12 * 60000),
        startTime: new Date(Date.now() - 8 * 60000),
        estimatedCompletion: new Date(Date.now() + 7 * 60000),
        customerName: "John Smith",
        specialInstructions: "Extra cheese, thin crust"
      },
      {
        id: 2,
        orderNumber: "ORD-002", 
        tableNumber: 3,
        items: [
          { name: "Chicken Tikka Masala", quantity: 1, prepTime: 25, status: ORDER_STATUS.PREPARING },
          { name: "Garlic Naan", quantity: 2, prepTime: 10, status: ORDER_STATUS.PREPARING }
        ],
        priority: PRIORITY_LEVELS.HIGH,
        chefId: 2,
        orderTime: new Date(Date.now() - 20 * 60000),
        startTime: new Date(Date.now() - 15 * 60000),
        estimatedCompletion: new Date(Date.now() + 10 * 60000),
        customerName: "Sarah Johnson",
        specialInstructions: "Mild spice level"
      },
      {
        id: 3,
        orderNumber: "ORD-003",
        tableNumber: 7,
        items: [
          { name: "Grilled Salmon", quantity: 1, prepTime: 18, status: ORDER_STATUS.QUEUED },
          { name: "Roasted Vegetables", quantity: 1, prepTime: 12, status: ORDER_STATUS.QUEUED }
        ],
        priority: PRIORITY_LEVELS.URGENT,
        chefId: 3,
        orderTime: new Date(Date.now() - 5 * 60000),
        startTime: null,
        estimatedCompletion: new Date(Date.now() + 18 * 60000),
        customerName: "Mike Davis",
        specialInstructions: "No butter on vegetables"
      }
    ];
    setOrders(mockOrders);

    // Simulate real-time updates
    const updateInterval = setInterval(() => {
      setOrders(prevOrders => 
        prevOrders.map(order => {
          // Simulate progress updates
          if (order.status === ORDER_STATUS.PREPARING && Math.random() > 0.7) {
            const allItemsReady = order.items.every(item => 
              item.status === ORDER_STATUS.READY || Math.random() > 0.5
            );
            if (allItemsReady) {
              return { ...order, status: ORDER_STATUS.READY };
            }
          }
          return order;
        })
      );
    }, 5000);

    return () => clearInterval(updateInterval);
  }, []);

  // Play notification sound for new orders or status changes
  const playNotification = () => {
    if (soundEnabled && audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
  };

  const getTimeElapsed = (startTime) => {
    if (!startTime) return 0;
    return Math.floor((currentTime - startTime) / 60000);
  };

  const getTimeRemaining = (estimatedCompletion) => {
    const remaining = Math.floor((estimatedCompletion - currentTime) / 60000);
    return Math.max(0, remaining);
  };

  const getProgressPercentage = (order) => {
    if (!order.startTime) return 0;
    const totalTime = (order.estimatedCompletion - order.startTime) / 60000;
    const elapsed = getTimeElapsed(order.startTime);
    return Math.min(100, (elapsed / totalTime) * 100);
  };

  const handleStartOrder = (orderId) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId
          ? { 
              ...order, 
              status: ORDER_STATUS.PREPARING,
              startTime: new Date(),
              items: order.items.map(item => ({ ...item, status: ORDER_STATUS.PREPARING }))
            }
          : order
      )
    );
    playNotification();
  };

  const handleCompleteOrder = (orderId) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId
          ? { 
              ...order, 
              status: ORDER_STATUS.READY,
              items: order.items.map(item => ({ ...item, status: ORDER_STATUS.READY }))
            }
          : order
      )
    );
    playNotification();
  };

  const handleCompleteItem = (orderId, itemIndex) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId
          ? {
              ...order,
              items: order.items.map((item, index) =>
                index === itemIndex ? { ...item, status: ORDER_STATUS.READY } : item
              )
            }
          : order
      )
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case ORDER_STATUS.QUEUED: return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case ORDER_STATUS.PREPARING: return "bg-blue-100 text-blue-800 border-blue-300";
      case ORDER_STATUS.READY: return "bg-green-100 text-green-800 border-green-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getUrgencyColor = (order) => {
    const timeRemaining = getTimeRemaining(order.estimatedCompletion);
    if (timeRemaining <= 0) return "border-red-500 bg-red-50";
    if (timeRemaining <= 5) return "border-orange-500 bg-orange-50";
    if (order.priority === PRIORITY_LEVELS.VIP || order.priority === PRIORITY_LEVELS.URGENT) {
      return "border-purple-500 bg-purple-50";
    }
    return "border-gray-200 bg-white";
  };

  const filteredOrders = selectedChef === "all" 
    ? orders 
    : orders.filter(order => order.chefId === parseInt(selectedChef));

  const sortedOrders = [...filteredOrders].sort((a, b) => {
    // Priority: VIP/Urgent first, then by time remaining
    if (a.priority.value !== b.priority.value) {
      return b.priority.value - a.priority.value;
    }
    return getTimeRemaining(a.estimatedCompletion) - getTimeRemaining(b.estimatedCompletion);
  });

  return (
    <div className="space-y-6">
      {/* Audio element for notifications */}
      <audio ref={audioRef} preload="auto">
        <source src="/notification.mp3" type="audio/mpeg" />
      </audio>

      {/* Header with Controls */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Live Kitchen Display</h2>
            <div className="text-lg font-mono text-gray-600">
              {currentTime.toLocaleTimeString()}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Chef Filter */}
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Chef:</label>
              <select
                value={selectedChef}
                onChange={(e) => setSelectedChef(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Chefs</option>
                {chefs.map(chef => (
                  <option key={chef.id} value={chef.id}>{chef.name}</option>
                ))}
              </select>
            </div>

            {/* Sound Toggle */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`px-4 py-2 rounded-md transition-colors duration-200 ${
                soundEnabled 
                  ? 'bg-green-100 text-green-800 hover:bg-green-200' 
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
            </button>
          </div>
        </div>

        {/* Kitchen Statistics */}
        <div className="mt-4 grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-yellow-50 p-3 rounded-lg">
            <div className="text-sm text-yellow-600">Queued</div>
            <div className="text-xl font-bold text-yellow-800">
              {orders.filter(o => o.status === ORDER_STATUS.QUEUED).length}
            </div>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg">
            <div className="text-sm text-blue-600">Preparing</div>
            <div className="text-xl font-bold text-blue-800">
              {orders.filter(o => o.status === ORDER_STATUS.PREPARING).length}
            </div>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-sm text-green-600">Ready</div>
            <div className="text-xl font-bold text-green-800">
              {orders.filter(o => o.status === ORDER_STATUS.READY).length}
            </div>
          </div>
          <div className="bg-red-50 p-3 rounded-lg">
            <div className="text-sm text-red-600">Overdue</div>
            <div className="text-xl font-bold text-red-800">
              {orders.filter(o => getTimeRemaining(o.estimatedCompletion) <= 0).length}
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

      {/* Order Display Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {sortedOrders.map((order) => {
          const chef = chefs.find(c => c.id === order.chefId);
          const timeElapsed = getTimeElapsed(order.startTime);
          const timeRemaining = getTimeRemaining(order.estimatedCompletion);
          const progress = getProgressPercentage(order);
          
          return (
            <div
              key={order.id}
              className={`rounded-lg shadow-lg border-2 transition-all duration-300 hover:shadow-xl ${getUrgencyColor(order)}`}
            >
              {/* Order Header */}
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-gray-800">
                      {order.orderNumber}
                    </span>
                    <span className="text-sm text-gray-600">
                      Table {order.tableNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${order.priority.color}`}>
                      {order.priority.label}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                      {order.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600">
                  <div><strong>Customer:</strong> {order.customerName}</div>
                  <div><strong>Chef:</strong> {chef?.name}</div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-4">
                <div className="space-y-2 mb-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                      <div className="flex-1">
                        <span className="font-medium">{item.quantity}x {item.name}</span>
                        <div className="text-xs text-gray-500">Prep time: {item.prepTime}m</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                        {order.status === ORDER_STATUS.PREPARING && item.status !== ORDER_STATUS.READY && (
                          <button
                            onClick={() => handleCompleteItem(order.id, index)}
                            className="p-1 text-green-600 hover:bg-green-100 rounded"
                          >
                            <FaCheck className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Special Instructions */}
                {order.specialInstructions && (
                  <div className="mb-4 p-2 bg-yellow-50 border border-yellow-200 rounded">
                    <div className="text-xs font-medium text-yellow-800 mb-1">Special Instructions:</div>
                    <div className="text-sm text-yellow-700">{order.specialInstructions}</div>
                  </div>
                )}

                {/* Progress and Timing */}
                <div className="space-y-3">
                  {order.status === ORDER_STATUS.PREPARING && (
                    <div>
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all duration-300 ${
                            timeRemaining <= 0 ? 'bg-red-500' :
                            timeRemaining <= 5 ? 'bg-orange-500' : 'bg-blue-500'
                          }`}
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between text-sm">
                    <div className="text-gray-600">
                      <FaClock className="inline w-3 h-3 mr-1" />
                      Elapsed: {timeElapsed}m
                    </div>
                    <div className={`font-medium ${
                      timeRemaining <= 0 ? 'text-red-600' :
                      timeRemaining <= 5 ? 'text-orange-600' : 'text-green-600'
                    }`}>
                      {timeRemaining <= 0 ? (
                        <><FaExclamationTriangle className="inline w-3 h-3 mr-1" />OVERDUE</>
                      ) : (
                        <>ETA: {timeRemaining}m</>
                      )}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex gap-2">
                  {order.status === ORDER_STATUS.QUEUED && (
                    <button
                      onClick={() => handleStartOrder(order.id)}
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      <FaPlay className="w-3 h-3" />
                      Start Cooking
                    </button>
                  )}
                  
                  {order.status === ORDER_STATUS.PREPARING && (
                    <button
                      onClick={() => handleCompleteOrder(order.id)}
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center justify-center gap-2"
                    >
                      <FaCheck className="w-3 h-3" />
                      Mark Ready
                    </button>
                  )}
                  
                  {order.status === ORDER_STATUS.READY && (
                    <div className="flex-1 px-4 py-2 bg-green-100 text-green-800 rounded-lg text-center font-medium">
                      Ready for Pickup
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {sortedOrders.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm p-8 text-center">
          <div className="text-gray-400 text-lg">No orders for selected chef</div>
        </div>
      )}
    </div>
  );
}
