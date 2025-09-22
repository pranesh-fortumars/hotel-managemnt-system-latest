// Reviews & ratings mock service using localStorage when MOCK enabled

const MOCK = import.meta?.env?.VITE_MOCK_API === 'true';
const key = 'dish_reviews';

function getStore() {
  if (!MOCK) return null;
  try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
}
function setStore(data) { localStorage.setItem(key, JSON.stringify(data)); }

export const ReviewsService = {
  async list(dishId) {
    if (MOCK) {
      const store = getStore();
      const items = store[dishId] || [];
      const avg = items.length ? (items.reduce((s, r) => s + (r.rating || 0), 0) / items.length) : 0;
      return { data: { reviews: items, average: avg } };
    }
    // return api.get(`/reviews/${dishId}`)
    return { data: { reviews: [], average: 0 } };
  },
  async add(dishId, review) {
    if (MOCK) {
      const store = getStore();
      if (!store[dishId]) store[dishId] = [];
      store[dishId].push({ ...review, id: Date.now() });
      setStore(store);
      const items = store[dishId];
      const avg = items.length ? (items.reduce((s, r) => s + (r.rating || 0), 0) / items.length) : 0;
      return { data: { ok: true, average: avg } };
    }
    // return api.post(`/reviews/${dishId}`, review)
    return { data: { ok: true, average: 0 } };
  }
};

export default ReviewsService;
