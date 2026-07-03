// api.js
import axios from "axios";

const isClient = typeof window !== "undefined";
const API = isClient
  ? "/backend"
  : (process.env.API_URL ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://127.0.0.1:8000").replace(/\/$/, "");

export const apiClient = axios.create({
  baseURL: API,
  withCredentials: true,
});

// Интерсептор для добавления токена
apiClient.interceptors.request.use(
  (config) => {
    if (isClient && config.requiresAuth) {
      const token = localStorage.getItem("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// === API функции ===
export const fetchDataOptions = () =>
  apiClient.get("/").then((res) => res.data);

export const loginAdmin = (data) =>
  apiClient.post("/login", data).then((res) => res.data);

export const createHandle = (type, data) =>
  apiClient
    .post(`/handle/${type}`, data, { requiresAuth: true })
    .then((res) => res.data);

export const updateHandle = (type, id, data) =>
  apiClient
    .put(`/handle/${type}/${id}`, data, { requiresAuth: true })
    .then((res) => res.data);

export const deleteHandle = (type, id) =>
  apiClient
    .delete(`/handle/${type}`, { data: { id }, requiresAuth: true })
    .then((res) => res.data);

export const fetchPriceCalc = () =>
  apiClient.get("/price-calc").then((res) => res.data);

// === Cart / Order ===
export const fetchCartItems = async () => {
  return apiClient.get("/cart").then((res) => res.data);
};

export const clearCartItems = async () => {
  return apiClient.delete("/cart").then((res) => res.data);
};

export const postCartItems = async (data) => {
  return apiClient.post("/cart/checkout", data).then((res) => res.data);
};

export const addCartItem = async (cartItem) => {
  return apiClient.post("/cart/product", cartItem).then((res) => res.data);
};

export const deleteCartItem = async (id) => {
  return apiClient.delete(`/cart/product/${id}`).then((res) => res.data);
};

export const editCartItem = async (id, quantity) => {
  return apiClient
    .patch(`/cart/product/${id}`, { quantity })
    .then((res) => res.data);
};

export const getOrder = (id) =>
  apiClient.get(`/order/${id}`).then((res) => res.data);

export const getOrders = () =>
  apiClient
    .get("/order/", { requiresAuth: true })
    .then((res) => res.data);
