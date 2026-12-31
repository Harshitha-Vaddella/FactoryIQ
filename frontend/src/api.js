
const API_BASE_URL = "http://127.0.0.1:8000/api";

export const API_ENDPOINTS = {
  projects: `${API_BASE_URL}/projects/`,
  production: `${API_BASE_URL}/production-orders/`,
  quality: `${API_BASE_URL}/quality-inspections/`,
  inventory: `${API_BASE_URL}/inventory-items/`,
  suppliers: `${API_BASE_URL}/suppliers/`,
  purchaseOrders: `${API_BASE_URL}/purchase-orders/`,
};

export async function apiRequest(url, method = "GET", data = null) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (data !== null) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(url, options);

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData ? JSON.stringify(errorData) : `API Error: ${response.status}`
    );
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}
