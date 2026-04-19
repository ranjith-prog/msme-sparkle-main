import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json"
  }
});

export const productApi = {
  list: (params) => api.get("/products", { params }),
  getById: (id) => api.get(`/products/${id}`),
  create: (payload) => api.post("/products", payload)
};

export const orderApi = {
  create: (payload) => api.post("/orders", payload),
  getById: (id) => api.get(`/orders/${id}`)
};

export const paymentApi = {
  createOrder: (payload) => api.post("/payment/create-order", payload),
  verify: (payload) => api.post("/payment/verify", payload)
};

export default api;
