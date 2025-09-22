// Simple mockable loyalty service
// Stores points per customer (by table or email) in localStorage when MOCK enabled
import api from './api';
const MOCK = import.meta?.env?.VITE_MOCK_API === 'true';

const key = 'loyalty_points';

function getStore() {
  if (!MOCK) return null; // Replace with API when backend ready
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
}

function setStore(data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export const LoyaltyService = {
  async getPoints(customerId) {
    if (MOCK) {
      const store = getStore();
      return { data: { points: store[customerId] || 0 } };
    }
    const res = await api.get(`/loyalty/${encodeURIComponent(customerId)}`);
    return { data: res.data };
  },

  async addPoints(customerId, amount) {
    if (MOCK) {
      const store = getStore();
      store[customerId] = (store[customerId] || 0) + amount;
      setStore(store);
      return { data: { points: store[customerId] } };
    }
    const res = await api.post(`/loyalty/${encodeURIComponent(customerId)}/add`, { amount });
    return { data: res.data };
  },

  // Simple discount: 1 point = 1 currency unit
  async applyDiscount(customerId, subtotal) {
    if (MOCK) {
      const store = getStore();
      const available = store[customerId] || 0;
      const discount = Math.min(available, subtotal);
      store[customerId] = available - discount;
      setStore(store);
      return { data: { discount, remaining: store[customerId] } };
    }
    const res = await api.post(`/loyalty/${encodeURIComponent(customerId)}/redeem`, { subtotal });
    return { data: res.data };
  }
};

export default LoyaltyService;
