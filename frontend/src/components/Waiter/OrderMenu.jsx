import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";

// Import images from the assets folder
import pizzaImg from "../../assets/menu/pizza.jpg";
import burgerImg from "../../assets/menu/burger.jpg";
import pastaImg from "../../assets/menu/pasta.jpg";
import brownieImg from "../../assets/menu/brownie.jpg";
import chickenImg from "../../assets/menu/chicken.jpg"; 

const menuItems = [
  { id: 1, dish: "Pizza Margherita", price: 250, image: pizzaImg, description: "Classic pizza with fresh mozzarella and basil." },
  { id: 2, dish: "Pasta", price: 120, image: pastaImg, description: "Spaghetti with a rich tomato sauce and herbs." },
  { id: 3, dish: "Chicken Tikka Masala", price: 220, image: chickenImg, description: "A popular Indian dish with marinated chicken in a creamy curry." },
  { id: 4, dish: "Veg Burger", price: 100, image: burgerImg, description: "A juicy plant-based patty with fresh vegetables." },
  { id: 5, dish: "Brownie With icecream", price: 180, image: brownieImg, description: "Warm chocolate brownie served with a scoop of vanilla ice cream." },
];

export default function OrderMenu({ onSendOrder, tables }) {
  const [selectedTable, setSelectedTable] = useState(null);
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [notification, setNotification] = useState({ message: '', visible: false });

  const handleDishToggle = (dish) => {
    setSelectedDishes(prevDishes =>
      prevDishes.find(item => item.id === dish.id)
        ? prevDishes.filter(item => item.id !== dish.id)
        : [...prevDishes, dish]
    );
  };

  const handleTableSelect = (e) => {
    setSelectedTable(e.target.value ? parseInt(e.target.value) : null);
  };

  const handleSubmitOrder = () => {
    if (!selectedTable || selectedDishes.length === 0) {
      setNotification({ message: "Please select a table and at least one dish.", visible: true, type: 'error' });
      return;
    }

    const newOrder = {
      id: uuidv4(),
      tableId: selectedTable,
      dishes: selectedDishes,
      status: "pending"
    };

    onSendOrder(selectedTable, newOrder);
    setSelectedTable(null);
    setSelectedDishes([]);
    setNotification({ message: `Order for Table ${selectedTable} has been sent to the kitchen!`, visible: true, type: 'success' });

    // Hide the notification after 3 seconds
    setTimeout(() => {
      setNotification({ message: '', visible: false });
    }, 3000);
  };

  const notificationClass = notification.type === 'success' ? 'bg-green-500' : 'bg-red-500';

  return (
    <div className="space-y-8 animate-fade-in relative">
      <h2 className="text-3xl font-bold text-gray-800">Take an Order</h2>
      <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-4">
          <label htmlFor="table-select" className="font-semibold text-gray-600">Select Table:</label>
          <select
            id="table-select"
            onChange={handleTableSelect}
            value={selectedTable || ""}
            className="p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1"
          >
            <option value="">-- Choose a Table --</option>
            {tables.map(table => (
              <option key={table.id} value={table.id}>{table.name}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map(item => (
            <div
              key={item.id}
              onClick={() => handleDishToggle(item)}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl cursor-pointer ${
                selectedDishes.find(dish => dish.id === item.id) ? 'border-2 border-blue-500' : 'border-2 border-transparent'
              }`}
            >
              <div className="w-full h-40 overflow-hidden">
                <img
                  src={item.image || 'https://via.placeholder.com/400x250.png?text=Dish+Image'}
                  alt={item.dish}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-4 text-center">
                <h4 className="font-bold text-lg text-gray-800">{item.dish}</h4>
                <p className="text-sm text-gray-600 my-1">{item.description}</p>
                <p className="text-xl font-bold text-blue-600">₹{item.price}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={handleSubmitOrder}
          className="w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Send Order to Kitchen
        </button>
      </div>

      {/* Notification Component */}
      {notification.visible && (
        <div className={`fixed bottom-8 left-1/2 transform -translate-x-1/2 p-4 rounded-lg shadow-lg text-white font-semibold transition-opacity duration-300 ${notificationClass}`}>
          {notification.message}
        </div>
      )}
    </div>
  );
}