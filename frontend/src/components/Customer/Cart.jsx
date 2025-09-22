import React from "react";

export default function Cart({ items = [], onCheckout }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    if (onCheckout) onCheckout();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg mx-auto animate-fade-in-up">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Cart</h2>
      {items.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Your cart is empty. Start adding some delicious items!</p>
      ) : (
        <>
          <div className="divide-y divide-gray-200">
            {items.map((item, idx) => (
              <div key={idx} className="py-4 flex justify-between items-center transition-transform duration-300 transform hover:scale-[1.01]">
                <span className="font-medium text-gray-700">{item.name}</span>
                <span className="text-gray-600">x{item.quantity}</span>
                <span className="text-blue-600 font-semibold">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between items-center font-bold text-lg">
            <span>Total:</span>
            <span className="text-blue-600">₹{total.toFixed(2)}</span>
          </div>
        </>
      )}
      <button
        className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
        onClick={handleCheckout}
        disabled={items.length === 0}
      >
        Proceed to Checkout
      </button>
    </div>
  );
}