// Lightweight WebSocket/SSE helper with mock fallback
// Usage:
// import { socket } from './services/socket';
// socket.connect();
// const unsubscribe = socket.subscribe('orders:update', (payload) => { ... });
// socket.emit('orders:status', { id, status });
// unsubscribe();

const MOCK = import.meta?.env?.VITE_MOCK_API === 'true';

class SimpleBus {
  constructor() {
    this.listeners = new Map();
    this.ticker = null;
  }
  connect() {
    if (MOCK && !this.ticker) {
      // Simulate kitchen -> waiter updates every 8s
      this.ticker = setInterval(() => {
        const sample = {
          id: Math.floor(Math.random() * 900) + 100,
          tableNumber: Math.floor(Math.random() * 10) + 1,
          status: Math.random() > 0.5 ? 'ready' : 'in_progress',
          priority: ['NORMAL','HIGH','VIP'][Math.floor(Math.random() * 3)],
          at: Date.now(),
        };
        this._emit('orders:update', sample);
      }, 8000);
    }
  }
  disconnect() {
    if (this.ticker) clearInterval(this.ticker);
    this.ticker = null;
    this.listeners.clear();
  }
  subscribe(channel, cb) {
    if (!this.listeners.has(channel)) this.listeners.set(channel, new Set());
    this.listeners.get(channel).add(cb);
    return () => {
      const set = this.listeners.get(channel);
      if (!set) return;
      set.delete(cb);
      if (set.size === 0) this.listeners.delete(channel);
    };
  }
  emit(channel, payload) {
    // In real mode we would send via native WebSocket
    this._emit(channel, payload);
  }
  _emit(channel, payload) {
    const set = this.listeners.get(channel);
    if (!set) return;
    set.forEach((cb) => cb(payload));
  }
}

export const socket = new SimpleBus();
export default socket;
