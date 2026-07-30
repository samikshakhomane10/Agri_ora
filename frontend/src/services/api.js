import axios from "axios";

export const API = axios.create({
  baseURL: "http://127.0.0.1:8000"
});

// 1. AUTH APIS
export const loginUser = async (credentials) => {
  const response = await API.post("/auth/login", credentials);
  return response.data;
};

export const registerCustomer = async (data) => {
  const response = await API.post("/customer/register", data);
  return response.data;
};

// 2. MARKETPLACE & DASHBOARD APIS
export const getMarketplaceHome = async () => {
  try {
    const response = await API.get("/api/dashboard/home");
    return response.data;
  } catch (err) {
    return { success: true, banners: [], categories: [], featured_farmers: [], products: [] };
  }
};

export const toggleWishlist = async (data) => {
  const response = await API.post("/api/wishlist/toggle", data);
  return response.data;
};

// 3. ADDRESSES & CHECKOUT
export const getUserAddresses = async (userId) => {
  try {
    const response = await API.get(`/addresses/${userId}`);
    return response.data;
  } catch (err) {
    try {
      const res2 = await API.get(`/api/addresses/${userId}`);
      return res2.data;
    } catch (e) {
      return { success: true, addresses: [] };
    }
  }
};

export const addAddress = async (addressData) => {
  try {
    const response = await API.post("/addresses/add", addressData);
    return response.data;
  } catch (err) {
    const res2 = await API.post("/addresses", addressData);
    return res2.data;
  }
};

export const checkoutOrder = async (orderData) => {
  try {
    const response = await API.post("/orders/checkout", orderData);
    return response.data;
  } catch (err) {
    const res2 = await API.post("/api/orders/checkout", orderData);
    return res2.data;
  }
};

export const getCustomerOrders = async (userId) => {
  try {
    const response = await API.get(`/orders/customer/${userId}`);
    return response.data;
  } catch (err) {
    try {
      const res2 = await API.get(`/api/orders/customer/${userId}`);
      return res2.data;
    } catch (e) {
      return { success: true, orders: [] };
    }
  }
};

// 4. FARMER APIS
export const getProducts = async (farmerId = 1) => {
  const response = await API.get(`/products/${farmerId}`);
  return response.data;
};

export const getOrders = async (farmerId = 1) => {
  const response = await API.get(`/orders/${farmerId}`);
  return response.data;
};

export const getFarmerProducts = getProducts;
export const getFarmerOrders = getOrders;

export const saveSettings = async (settingsData) => {
  const response = await API.post("/settings/save", settingsData);
  return response.data;
};

export default API;