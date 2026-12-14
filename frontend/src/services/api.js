/**
 * SaveBite API Client
 * Seamlessly interfaces with the Express backend, with fast timeout and
 * automatic fallback to local state when running offline or standalone.
 */

const API_BASE = import.meta.env.VITE_API_URL || '';

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 3500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return null;
    }
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export const api = {
  async getHealth() {
    const data = await fetchJsonWithTimeout(`${API_BASE}/api/health`);
    return data || { status: 'offline' };
  },

  async getCampuses() {
    const data = await fetchJsonWithTimeout(`${API_BASE}/api/campuses`);
    return data?.success ? data.data : null;
  },

  async getProducts(params = {}) {
    const query = new URLSearchParams(params).toString();
    const data = await fetchJsonWithTimeout(`${API_BASE}/api/products?${query}`);
    return data?.success ? data.data : null;
  },

  async createProduct(productData) {
    const data = await fetchJsonWithTimeout(`${API_BASE}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
    return data || { success: false, offline: true };
  },

  async getOrders(params = {}) {
    const query = new URLSearchParams(params).toString();
    const data = await fetchJsonWithTimeout(`${API_BASE}/api/orders?${query}`);
    return data?.success ? data.data : null;
  },

  async createOrder(orderPayload) {
    const data = await fetchJsonWithTimeout(`${API_BASE}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    return data || { success: false, offline: true };
  },

  async verifyOrder(verifyPayload) {
    const data = await fetchJsonWithTimeout(`${API_BASE}/api/orders/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(verifyPayload)
    });
    return data || { success: false, offline: true };
  },

  async getEsgMetrics() {
    const data = await fetchJsonWithTimeout(`${API_BASE}/api/esg`);
    return data?.success ? data.data : null;
  }
};
