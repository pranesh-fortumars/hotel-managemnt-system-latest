import api from "./api";

const MOCK = import.meta?.env?.VITE_MOCK_API === "true";

// In-memory mock store (for dev without backend)
let mockOrders = [
  { id: 101, tableNumber: 5, items: ["Margherita Pizza"], priority: "VIP", status: "ready", customerName: "John Smith", orderTime: Date.now() - 15 * 60000 },
  { id: 102, tableNumber: 3, items: ["Chicken Tikka"], priority: "HIGH", status: "in_progress", customerName: "Sarah Johnson", orderTime: Date.now() - 25 * 60000 },
];

export const OrdersService = {
  async list(params = {}) {
    if (MOCK) {
      // basic filter/sort stub
      let data = [...mockOrders];
      if (params.status) data = data.filter((o) => o.status === params.status);
      return { data };
    }
    return api.get("/orders", { params });
  },

  async create(order) {
    if (MOCK) {
      const newOrder = { id: Date.now(), status: "queued", priority: order.priority || "NORMAL", orderTime: Date.now(), ...order };
      mockOrders.push(newOrder);
      return { data: newOrder };
    }
    return api.post("/orders", order);
  },

  async updateStatus(orderId, status) {
    if (MOCK) {
      mockOrders = mockOrders.map((o) => (o.id === orderId ? { ...o, status } : o));
      return { data: mockOrders.find((o) => o.id === orderId) };
    }
    return api.patch(`/orders/${orderId}/status`, { status });
  },

  async setPriority(orderId, priority) {
    if (MOCK) {
      mockOrders = mockOrders.map((o) => (o.id === orderId ? { ...o, priority } : o));
      return { data: mockOrders.find((o) => o.id === orderId) };
    }
    return api.patch(`/orders/${orderId}/priority`, { priority });
  },

  async byId(orderId) {
    if (MOCK) {
      return { data: mockOrders.find((o) => o.id === orderId) };
    }
    return api.get(`/orders/${orderId}`);
  },
};

export default OrdersService;
