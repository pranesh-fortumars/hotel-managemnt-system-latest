import React, { useState } from "react";

// Import images directly so the bundler can process them correctly.
// These paths are relative to the current file's location.
import burgerImage from "../../assets/menu/burger.jpg";
import indianImage from "../../assets/menu/indian.jpg";
import pizzaImage from "../../assets/menu/pizza.jpg";

const categoryImages = {
  Breakfast: burgerImage,
  Lunch: indianImage,
  Dinner: pizzaImage,
};

export default function AddMenuItem() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Breakfast");
  const [image, setImage] = useState("");
  const [isSpecial, setIsSpecial] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Added menu item: ${name} to ${category}. Is Today's Special: ${
        isSpecial ? "Yes" : "No"
      }`
    );
    setName("");
    setDescription("");
    setImage("");
    setIsSpecial(false);
  };

  return (
    <div className="space-y-8">
      {/* Category Tabs */}
      <div className="flex space-x-4 border-b border-gray-200">
        {Object.keys(categoryImages).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`py-3 px-6 -mb-px font-medium text-lg transition-colors duration-200 ${
              category === cat
                ? "border-b-4 border-orange-600 text-orange-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Category Image Display */}
      <div className="flex items-center justify-center mb-6">
        <div className="w-64 h-40 rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
          <img
            src={categoryImages[category]}
            alt={category}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      
      {/* Add Menu Item Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Item Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition duration-200"
            required
          />
        </div>
        <div>
          <label className="block text-gray-700 font-medium mb-2">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition duration-200"
            required
          ></textarea>
        </div>
        
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={isSpecial}
            onChange={(e) => setIsSpecial(e.target.checked)}
            className="h-5 w-5 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
          />
          <label className="text-gray-700 font-medium">
            Mark as Today's Special
          </label>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-600 transition transform hover:scale-105"
        >
          Add Menu Item
        </button>
      </form>
    </div>
  );
}