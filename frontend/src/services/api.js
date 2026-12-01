/**
 * SaveBite API Client
 * Seamlessly interfaces with the Express backend, with automatic fallback
 * to local state when running offline or standalone.
 */

const API_BASE = import.meta.env.VITE_API_URL || '';

export const api = {
  async getHealth() {
    try {
      const res = await fetch(`${API_BASE}/api/health`);
      return await res.json();
    } catch (e) {
      return { status: 'offline', error: e.message };
    }
  },

  async getCampuses() {
    try {
      const res = await fetch(`${API_BASE}/api/campuses`);
      const data = await res.json();
      return data.success ? data.data : null;
    } catch {
      return null;
    }
  },

  async getProducts(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE}/api/products?${query}`);
      const data = await res.json();
      return data.success ? data.data : null;
    } catch {
      return null;
    }
  },

  async createProduct(productData) {
    try {
      const res = await fetch(`${API_BASE}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  async getOrders(params = {}) {
    try {
      const query = new URLSearchParams(params).toString();
      const res = await fetch(`${API_BASE}/api/orders?${query}`);
      const data = await res.json();
      return data.success ? data.data : null;
    } catch {
      return null;
    }
  },

  async createOrder(orderPayload) {
    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderPayload)
      });
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  async verifyOrder(verifyPayload) {
    try {
      const res = await fetch(`${API_BASE}/api/orders/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(verifyPayload)
      });
      return await res.json();
    } catch (e) {
      return { success: false, error: e.message };
    }
  },

  async getEsgMetrics() {
    try {
      const res = await fetch(`${API_BASE}/api/esg`);
      const data = await res.json();
      return data.success ? data.data : null;
    } catch {
      return null;
    }
  }
};
