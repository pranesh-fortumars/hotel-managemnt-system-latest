import React, { useState } from "react";

export default function ReservationForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    ampm: "AM", // New state for AM/PM
    people: 1,
    message: "",
    isVIP: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Combine time and AM/PM into a single string for submission
    const submittedData = {
      ...formData,
      time: `${formData.time} ${formData.ampm}`,
    };
    onSubmit(submittedData);
    // Reset form after submission
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      ampm: "AM",
      people: 1,
      message: "",
      isVIP: false,
    });
  };

  const inputClass = "w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-colors duration-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} className={inputClass} required />
        <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} className={inputClass} required />
        <input type="tel" name="phone" placeholder="Your Phone" value={formData.phone} onChange={handleChange} className={inputClass} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input type="date" name="date" value={formData.date} onChange={handleChange} className={inputClass} required />
        <input type="time" name="time" value={formData.time} onChange={handleChange} className={inputClass} required />
        <input type="number" name="people" placeholder="# of people" value={formData.people} onChange={handleChange} className={inputClass} min="1" required />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
        <label htmlFor="time-ampm" className="md:col-span-1 text-gray-700 font-medium">Time Slot</label>
        <div className="md:col-span-2 flex space-x-2">
          <input type="time" name="time" value={formData.time} onChange={handleChange} className={`${inputClass} w-2/3`} required />
          <select name="ampm" value={formData.ampm} onChange={handleChange} className={`${inputClass} w-1/3`}>
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
        </div>
      </div>
      <textarea name="message" placeholder="Message" value={formData.message} onChange={handleChange} className={`${inputClass} h-24`} />
      <div className="flex items-center space-x-2">
        <input type="checkbox" name="isVIP" checked={formData.isVIP} onChange={handleChange} id="isVIP" className="form-checkbox h-5 w-5 text-blue-600 rounded" />
        <label htmlFor="isVIP" className="text-gray-700">VIP Priority Reservation</label>
      </div>
      <button type="submit" className="w-full py-3 rounded-lg text-white font-semibold transition-colors duration-300 bg-blue-600 hover:bg-blue-700">
        Book a Table
      </button>
    </form>
  );
}