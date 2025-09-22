import React, { useState } from "react";
import { useParams } from "react-router-dom";
import MenuList from "../components/Customer/MenuList";
import Cart from "../components/Customer/Cart";
import Header from "../components/Shared/Header";
import Sidebar from "../components/Shared/Sidebar";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock } from 'react-icons/fa';
import OrderTracker from "../components/Customer/OrderTracker";
import LoyaltyPanel from "../components/Customer/LoyaltyPanel";
import Reviews from "../components/Customer/Reviews";
import OrdersService from "../services/ordersService";

// Payroll component
function Payroll({ cart, onPayment }) {
  const [method, setMethod] = useState("");
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const paymentMethods = [
    { value: "atm", name: "ATM Card" },
    { value: "debit", name: "Debit Card" },
    { value: "upi", name: "UPI (Google Pay, PhonePe)" },
  ];

  const handlePaymentClick = () => {
    if (method) {
      toast.success("Payment successful! Thank you for your order.", {
        position: "bottom-center",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      onPayment(method);
      localStorage.removeItem("cart");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-lg mx-auto transform transition-all duration-300 animate-fade-in-up">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Confirm Payment</h2>
      <p className="text-lg text-gray-600 mb-4">
        Total Amount: <span className="font-extrabold text-blue-600">₹{total.toFixed(2)}</span>
      </p>
      <div className="space-y-4">
        <label className="block text-gray-600 font-semibold mb-2">Select Payment Method</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {paymentMethods.map((pm) => (
            <button
              key={pm.value}
              onClick={() => setMethod(pm.value)}
              className={`py-3 rounded-lg border-2 font-semibold transition-all duration-200 ${
                method === pm.value
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
            >
              {pm.name}
            </button>
          ))}
        </div>
      </div>
      <button
        className="mt-6 w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        disabled={!method}
        onClick={handlePaymentClick}
      >
        Pay Now
      </button>
    </div>
  );
}

// Contact Info Card component
function ContactInfoCard({ icon, title, content }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex items-start space-x-4 transition-all duration-300 transform hover:scale-[1.03]">
      <div className="bg-blue-500 rounded-full w-12 h-12 flex items-center justify-center text-white flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-1">{content}</p>
      </div>
    </div>
  );
}

// Feedback Form component
function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevData => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.info("Thank you for your valuable feedback!", {
      position: "bottom-center",
      autoClose: 3000,
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const inputClass = "w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400 transition-colors duration-300";

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Contact Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ContactInfoCard 
          icon={<FaMapMarkerAlt className="text-2xl" />}
          title="Address"
          content="11 th Street,Ghandhi Nagar,
            Chennai,India - 600025 "
        />
        <ContactInfoCard 
          icon={<FaPhoneAlt className="text-2xl" />}
          title="Call Us"
          content="+91 9876543210"
        />
        <ContactInfoCard 
          icon={<FaEnvelope className="text-2xl" />}
          title="Email Us"
          content="info@example.com"
        />
        <ContactInfoCard 
          icon={<FaClock className="text-2xl" />}
          title="Opening Hours"
          content="Mon-Sat: 9:00 AM - 10:00 PM; Sunday: Closed"
        />
      </div>

      {/* Form Section */}
      <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Send Us a Message</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input 
              type="text" 
              name="name" 
              placeholder="Your Name" 
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
              required 
            />
            <input 
              type="email" 
              name="email" 
              placeholder="Your Email" 
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              required 
            />
          </div>
          <input 
            type="text" 
            name="subject" 
            placeholder="Subject" 
            value={formData.subject}
            onChange={handleChange}
            className={inputClass}
            required 
          />
          <textarea
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            className={`${inputClass} h-32`}
            required
          />
          <button
            type="submit"
            className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

// Main CustomerHome component
export default function CustomerHome() {
  const [activeTab, setActiveTab] = useState(0);
  const { tableId } = useParams(); // Get tableId from URL
  const [cart, setCart] = useState(JSON.parse(localStorage.getItem("cart")) || []);
  
  const handleAddToCart = (item, quantity = 1) => {
    let updatedCart = [...cart];
    const existing = updatedCart.find(i => i.name === item.name);
    
    if (existing) {
      existing.quantity += quantity;
    } else {
      updatedCart.push({ ...item, quantity: quantity });
    }
    
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);

    toast.success(`${item.dish} added to cart! (x${quantity})`, {
        position: "top-right",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
    });
  };

  const handleCheckout = () => {
    setActiveTab(2);
  };

  const handlePayment = async (method) => {
    // Create order after successful payment
    try {
      const orderPayload = {
        tableNumber: Number(tableId) || 0,
        items: cart.map((i) => ({ name: i.name || i.dish || 'Item', quantity: i.quantity, price: i.price })),
        priority: "NORMAL",
        status: "queued",
        customerName: `Table-${tableId || 'Guest'}`,
        orderTime: Date.now(),
      };
      const res = await OrdersService.create(orderPayload);
      const newId = res.data?.id;
      if (newId) {
        localStorage.setItem("last_order_id", String(newId));
      }
      toast.success(`Order placed! ID #${newId}`, { autoClose: 2000 });
    } catch (e) {
      toast.error("Failed to create order. Running in mock mode?", { autoClose: 2500 });
    }
    setCart([]);
    setActiveTab(3); // jump to Tracking tab
  };

  const TABS = [
    {
      name: "Our Menu",
      component: <MenuList onAdd={handleAddToCart} />,
    },
    {
      name: "Your Cart",
      component: <Cart items={cart} onCheckout={handleCheckout} />,
    },
    {
      name: "Payroll",
      component: <Payroll cart={cart} onPayment={handlePayment} />,
    },
    {
      name: "Tracking",
      component: <OrderTracker />,
    },
    {
      name: "Loyalty",
      component: <LoyaltyPanel customerId={`table-${tableId || 'guest'}`} />,
    },
    {
      name: "Reviews",
      component: <Reviews />,
    },
    {
      name: "Feedback",
      component: <FeedbackForm />,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 text-gray-800 dark:text-slate-100 flex flex-col">
      <Header title={`Table ${tableId || 'Menu'}`} userRole="customer" />
      <div className="flex flex-1">
        <Sidebar
          items={TABS.map(tab => tab.name)}
          onSelect={setActiveTab}
          activeIdx={activeTab}
        />
        <main className="flex-1 p-8 bg-gray-50 dark:bg-slate-900">
          <div className="w-full max-w-4xl mx-auto">
            {TABS[activeTab].component}
          </div>
        </main>
      </div>
      <ToastContainer position="bottom-center" />
    </div>
  );
}