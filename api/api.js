import apiClient from "./apiClient";

// Auth APIs
export const authAPI = {
  register: (data) =>
    apiClient.post("/auth/register", data),
  
  login: (data) =>
    apiClient.post("/auth/login", data),
  
  logout: () =>
    apiClient.post("/auth/logout"),
  
  getCurrentUser: () =>
    apiClient.get("/auth/me"),
  
  refreshToken: () =>
    apiClient.post("/auth/refresh")
};

// User APIs
export const userAPI = {
  getAllUsers: () =>
    apiClient.get("/users"),
  
  getUserById: (id) =>
    apiClient.get(`/users/${id}`),
  
  updateUser: (id, data) =>
    apiClient.put(`/users/${id}`, data),
  
  deleteUser: (id) =>
    apiClient.delete(`/users/${id}`),
  
  toggleUserStatus: (id) =>
    apiClient.patch(`/users/${id}/toggle-status`)
};
