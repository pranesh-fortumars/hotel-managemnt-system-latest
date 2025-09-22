import React, { useEffect, useState } from "react";
import { menuItems } from "./MenuList";
import ReviewsService from "../../services/reviewsService";

function Stars({ value = 0, onChange }) {
  const [hover, setHover] = useState(0);
  const stars = [1, 2, 3, 4, 5];
  return (
    <div className="flex gap-1">
      {stars.map((s) => (
        <button
          key={s}
          type="button"
          onMouseEnter={() => setHover(s)}
          onMouseLeave={() => setHover(0)}
          onClick={() => onChange && onChange(s)}
          className={(hover || value) >= s ? "text-yellow-500" : "text-gray-300"}
          aria-label={`${s} star`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function Reviews() {
  const [selectedDish, setSelectedDish] = useState(menuItems[0]?.id || 1);
  const [reviews, setReviews] = useState([]);
  const [average, setAverage] = useState(0);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const load = async (dishId) => {
    const res = await ReviewsService.list(dishId);
    setReviews(res.data?.reviews || []);
    setAverage(res.data?.average || 0);
  };

  useEffect(() => { load(selectedDish); }, [selectedDish]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) return;
    await ReviewsService.add(selectedDish, { rating, comment });
    setRating(0);
    setComment("");
    load(selectedDish);
  };

  const dish = menuItems.find((m) => m.id === selectedDish);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Reviews & Ratings</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Select Dish</label>
            <select value={selectedDish} onChange={(e) => setSelectedDish(Number(e.target.value))} className="w-full border rounded p-2">
              {menuItems.map((m) => (
                <option key={m.id} value={m.id}>{m.dish}</option>
              ))}
            </select>
          </div>
          <div className="p-3 bg-yellow-50 rounded">
            <div className="text-xs text-yellow-700">Average Rating</div>
            <div className="text-xl font-bold text-yellow-800">{average.toFixed(1)} / 5</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Add your review for {dish?.dish}</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Rating</label>
            <Stars value={rating} onChange={setRating} />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Comment</label>
            <textarea value={comment} onChange={(e) => setComment(e.target.value)} className="w-full border rounded p-2 h-24" placeholder="Share your experience (optional)" />
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Submit Review</button>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Recent Reviews</h3>
        {reviews.length === 0 ? (
          <div className="text-gray-500">No reviews yet for this dish.</div>
        ) : (
          <ul className="space-y-3">
            {reviews.map((r) => (
              <li key={r.id} className="border rounded p-3">
                <div className="flex items-center justify-between">
                  <Stars value={r.rating} />
                  <span className="text-xs text-gray-400">#{r.id}</span>
                </div>
                {r.comment && <div className="text-gray-700 mt-2">{r.comment}</div>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
