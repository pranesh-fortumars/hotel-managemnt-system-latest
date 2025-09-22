import React, { useEffect, useMemo, useState } from "react";
import LoyaltyService from "../../services/loyaltyService";

export default function LoyaltyPanel({ customerId }) {
  const effectiveId = useMemo(() => customerId || "guest", [customerId]);
  const [points, setPoints] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [discount, setDiscount] = useState(0);

  const refresh = async () => {
    const res = await LoyaltyService.getPoints(effectiveId);
    setPoints(res.data?.points || 0);
  };

  useEffect(() => { refresh(); }, [effectiveId]);

  const handleAddPoints = async () => {
    const add = Number(prompt("Add points (e.g., 50)", "50"));
    if (!add || add <= 0) return;
    await LoyaltyService.addPoints(effectiveId, add);
    refresh();
  };

  const handleApply = async () => {
    const res = await LoyaltyService.applyDiscount(effectiveId, Number(subtotal) || 0);
    setDiscount(res.data?.discount || 0);
    refresh();
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6 space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Loyalty & Discounts</h2>
      <div className="text-gray-700">Customer: <span className="font-semibold">{effectiveId}</span></div>
      <div className="flex items-center gap-3">
        <div className="p-3 bg-blue-50 rounded">
          <div className="text-xs text-blue-600">Available Points</div>
          <div className="text-xl font-bold text-blue-800">{points}</div>
        </div>
        <button onClick={handleAddPoints} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Add Points</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Subtotal</label>
          <input type="number" value={subtotal} onChange={(e) => setSubtotal(e.target.value)} className="w-full border rounded p-2" placeholder="Enter subtotal" />
        </div>
        <button onClick={handleApply} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">Apply Discount</button>
        <div className="p-3 bg-green-50 rounded">
          <div className="text-xs text-green-600">Discount Applied</div>
          <div className="text-xl font-bold text-green-800">{discount}</div>
        </div>
      </div>
      <div className="text-gray-600 text-sm">Note: In mock mode, points and discounts are stored in your browser.</div>
    </div>
  );
}
