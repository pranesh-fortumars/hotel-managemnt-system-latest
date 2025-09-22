import React, { useState, useEffect } from 'react';

export default function OrderList({ unassignedOrders, assignedOrders, onLoadBalance }) {
    const [timeRemaining, setTimeRemaining] = useState({});

    useEffect(() => {
        const interval = setInterval(() => {
            const newTimeRemaining = {};
            assignedOrders.forEach(assignment => {
                const timeLeft = Math.max(0, Math.ceil((assignment.completionTime - Date.now()) / 1000));
                newTimeRemaining[assignment.order.id] = timeLeft;
            });
            setTimeRemaining(newTimeRemaining);
        }, 1000);

        return () => clearInterval(interval);
    }, [assignedOrders]);

    const groupedAssignments = assignedOrders.reduce((acc, current) => {
        const chefName = current.chef.name;
        if (!acc[chefName]) {
            acc[chefName] = {
                chef: current.chef,
                orders: []
            };
        }
        acc[chefName].orders.push(current.order);
        return acc;
    }, {});

    const renderOrderCard = (order) => {
        const timeLeft = timeRemaining[order.id];
        const isReady = timeLeft <= 0;

        return (
            <li key={order.id} className="p-4 rounded-lg bg-white border border-gray-200 shadow-sm flex flex-col">
                <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-gray-800">{order.dish}</span>
                    {isReady ? (
                        <span className="text-xs text-green-600 font-bold uppercase">Ready</span>
                    ) : (
                        <span className="text-sm text-gray-500">{timeLeft}s</span>
                    )}
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-blue-500 transition-all duration-1000"
                        style={{ width: `${100 - (timeLeft / order.prepTime) * 100}%` }}
                    ></div>
                </div>
            </li>
        );
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-700">Order Management</h2>
                {unassignedOrders.length > 0 && (
                    <button
                        onClick={onLoadBalance}
                        className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-full shadow-lg hover:bg-blue-700 transition-colors duration-300"
                    >
                        Distribute Orders ({unassignedOrders.length})
                    </button>
                )}
            </div>

            {unassignedOrders.length > 0 && (
                <div className="bg-gray-100 rounded-xl p-6 border border-dashed border-gray-300 animate-pulse">
                    <h3 className="text-xl font-semibold text-gray-600 mb-4">Incoming Orders</h3>
                    <ul className="space-y-3 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {unassignedOrders.map(order => (
                            <li key={order.id} className="p-4 bg-white rounded-lg shadow flex justify-between items-center">
                                <span className="font-medium text-gray-800">{order.dish}</span>
                                <span className="text-sm text-gray-500">{order.prepTime} min</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-700">Live Order Assignments</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Object.values(groupedAssignments).map((group, idx) => (
                        <div key={idx} className="bg-white rounded-xl shadow-md p-6 border border-gray-200 transition-all duration-300 transform hover:translate-y-[-2px]">
                            <h4 className="text-lg font-semibold text-blue-600 mb-4">{group.chef.name}'s Orders</h4>
                            <ul className="space-y-3">
                                {group.orders.map(order => renderOrderCard(order))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}