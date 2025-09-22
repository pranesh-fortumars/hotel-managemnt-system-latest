import React, { useEffect, useState } from "react";
import chefImage from "../../assets/chef.jpg";
import waiterImage from "../../assets/waiter.jpg";
import StaffService from "../../services/staffService";

export default function AddEmployee() {
  const [name, setName] = useState("");
  const [role, setRole] = useState(null); // no role selected yet
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadEmployees = async () => {
    const res = await StaffService.listEmployees();
    setEmployees(res.data || []);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !role) return;
    setLoading(true);
    try {
      await StaffService.createEmployee({ name, role: role.toLowerCase() });
      await loadEmployees();
      setName("");
      setRole(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center p-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-8">Select Employee Role</h2>
      
      {/* Role Selection Cards */}
      {!role && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-2xl">
          {/* Chef Card */}
          <div
            onClick={() => handleRoleSelect("Chef")}
            className="flex flex-col items-center bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105"
          >
            <img 
              src={chefImage} 
              alt="Chef" 
              className="w-32 h-32 rounded-full object-cover mb-4 ring-4 ring-orange-500" 
            />
            <h3 className="text-xl font-semibold text-gray-800">Chef</h3>
            <p className="text-sm text-gray-600 text-center mt-2">
              Manages kitchen operations and food preparation.
            </p>
          </div>

          {/* Waiter Card */}
          <div
            onClick={() => handleRoleSelect("Waiter")}
            className="flex flex-col items-center bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105"
          >
            <img 
              src={waiterImage} 
              alt="Waiter" 
              className="w-32 h-32 rounded-full object-cover mb-4 ring-4 ring-blue-500" 
            />
            <h3 className="text-xl font-semibold text-gray-800">Waiter</h3>
            <p className="text-sm text-gray-600 text-center mt-2">
              Handles customer service and order delivery.
            </p>
          </div>
        </div>
      )}

      {/* Employee Details Form (conditionally rendered) */}
      {role && (
        <div className="w-full max-w-md mt-10 p-8 bg-gray-50 rounded-xl shadow-inner animate-fade-in">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
            Adding a {role}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 transition duration-200"
                required
              />
            </div>
            <div className="text-center">
              <p className="text-gray-600">
                **Role:** <span className="font-semibold text-orange-600">{role}</span>
              </p>
            </div>
            <button
              type="submit"
              disabled={loading}
              className={`w-full ${loading ? 'bg-orange-300' : 'bg-orange-600 hover:bg-orange-700'} text-white py-3 rounded-lg font-bold text-lg transition transform hover:scale-105`}
            >
              {loading ? 'Adding...' : `Add ${role}`}
            </button>
          </form>
          <button 
            onClick={() => setRole(null)} 
            className="mt-4 w-full text-gray-500 hover:text-gray-700 transition-colors duration-200"
          >
            &larr; Change Role
          </button>
        </div>
      )}

      {/* Existing Employees List */}
      <div className="w-full max-w-3xl mt-12">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Employees</h3>
        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="p-3">ID</th>
                <th className="p-3">Name</th>
                <th className="p-3">Role</th>
              </tr>
            </thead>
            <tbody>
              {employees.length === 0 && (
                <tr><td className="p-3 text-gray-500" colSpan={3}>No employees yet</td></tr>
              )}
              {employees.map((e) => (
                <tr key={e.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{e.id}</td>
                  <td className="p-3">{e.name}</td>
                  <td className="p-3 capitalize">{e.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}