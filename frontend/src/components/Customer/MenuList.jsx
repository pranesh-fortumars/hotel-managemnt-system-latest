import React, { useState } from "react";
import pizzaImg from "../../assets/menu/pizza.jpg";
import burgerImg from "../../assets/menu/burger.jpg";
import pastaImg from "../../assets/menu/pasta.jpg";
import chickenImg from "../../assets/menu/chicken.jpg";
import brownieImg from "../../assets/menu/brownie.jpg";

export const menuItems = [
  { 
    id: 1, 
    dish: "Pizza Margherita", 
    price: 350, 
    image: pizzaImg, 
    description: "Classic Italian pizza with fresh mozzarella and basil." 
  },
  { 
    id: 2, 
    dish: "Veg Burger", 
    price: 180, 
    image: burgerImg, 
    description: "A juicy, plant-based patty with fresh vegetables and signature sauce." 
  },
  { 
    id: 3, 
    dish: "Pasta", 
    price: 250, 
    image: pastaImg, 
    description: "Spaghetti tossed in a rich tomato sauce with fresh herbs." 
  },
  { 
    id: 4, 
    dish: "Chicken Tikka Masala", 
    price: 420, 
    image: chickenImg, 
    description: "Marinated chicken in a creamy, flavorful Indian curry." 
  },
  { 
    id: 5, 
    dish: "Brownie with Ice Cream", 
    price: 200, 
    image: brownieImg, 
    description: "Warm, fudgy chocolate brownie served with a scoop of vanilla ice cream." 
  },
];

export default function MenuList({ onAdd }) {
  const [quantities, setQuantities] = useState({});

  const handleQuantityChange = (itemId, quantity) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: quantity,
    }));
  };

  const handleAddToCart = (item) => {
    const quantity = quantities[item.id] || 1;
    onAdd(item, quantity);
    setQuantities(prev => ({
        ...prev,
        [item.id]: 0, // Reset quantity after adding
    }));
  };

  return (
    <div className="p-8 bg-gray-50 rounded-2xl animate-fade-in">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Our Menu</h2>
      <p className="text-center text-gray-600 mb-10">Select your favorite dishes and their quantity. Click on the button to add it to your cart!</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl"
          >
            <div className="w-full h-48 overflow-hidden">
              <img
                src={item.image}
                alt={item.dish}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
              />
            </div>
            <div className="p-6 flex flex-col items-center text-center">
              <h3 className="text-xl font-bold text-gray-800">{item.dish}</h3>
              <p className="text-sm text-gray-600 my-2">{item.description}</p>
              <p className="text-2xl font-bold text-blue-600 mt-2">₹{item.price}</p>
              
              <div className="flex items-center justify-center mt-4 space-x-2">
                <label htmlFor={`quantity-${item.id}`} className="text-gray-700">Qty:</label>
                <input
                  type="number"
                  id={`quantity-${item.id}`}
                  value={quantities[item.id] || 1}
                  onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                  min="1"
                  className="w-16 text-center border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              <button
                onClick={() => handleAddToCart(item)}
                className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}