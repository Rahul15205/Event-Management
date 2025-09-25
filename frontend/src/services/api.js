import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  signup: (userData) => api.post('/auth/signup', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  updateProfile: (userData) => api.put('/auth/profile', userData),
};

// Users API
export const usersAPI = {
  getUsers: (params) => api.get('/users', { params }),
  getUser: (id) => api.get(`/users/${id}`),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
  blockUser: (id) => api.put(`/users/${id}/block`),
};

// Products API
export const productsAPI = {
  getProducts: (params) => api.get('/products', { params }),
  getProduct: (id) => api.get(`/products/${id}`),
  createProduct: (productData) => api.post('/products', productData),
  updateProduct: (id, productData) => api.put(`/products/${id}`, productData),
  deleteProduct: (id) => api.delete(`/products/${id}`),
  getCategories: () => api.get('/products/categories'),
};

// Vendors API
export const vendorsAPI = {
  getProducts: (params) => api.get('/vendors/products', { params }),
  getOrders: (params) => api.get('/vendors/orders', { params }),
  updateOrderStatus: (id, status) => api.put(`/vendors/orders/${id}/status`, { status }),
  getDashboard: () => api.get('/vendors/dashboard'),
};

// Cart API
export const cartAPI = {
  getCart: () => api.get('/cart'),
  addToCart: (productId, quantity) => api.post('/cart/add', { productId, quantity }),
  updateCartItem: (productId, quantity) => api.put('/cart/update', { productId, quantity }),
  removeFromCart: (productId) => api.delete(`/cart/remove/${productId}`),
  clearCart: () => api.delete('/cart/clear'),
};

// Orders API
export const ordersAPI = {
  createOrder: (orderData) => api.post('/orders', orderData),
  getOrders: (params) => api.get('/orders', { params }),
  getOrder: (id) => api.get(`/orders/${id}`),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  getAllOrders: (params) => api.get('/orders/admin/all', { params }),
};

// Request Items API
export const requestAPI = {
  createRequest: (requestData) => api.post('/request', requestData),
  getRequests: (params) => api.get('/request', { params }),
  getRequest: (id) => api.get(`/request/${id}`),
  updateRequest: (id, requestData) => api.put(`/request/${id}`, requestData),
  deleteRequest: (id) => api.delete(`/request/${id}`),
  getAllRequests: (params) => api.get('/request/admin/all', { params }),
  updateRequestStatus: (id, status, adminNotes) => api.put(`/request/admin/${id}/status`, { status, adminNotes }),
  deleteRequestAdmin: (id) => api.delete(`/request/admin/${id}`),
};

export default api;
