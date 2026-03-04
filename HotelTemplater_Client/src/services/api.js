import axios from 'axios';

export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Helper function to get auth header
const getAuthHeader = () => {
  const token = localStorage.getItem('authToken');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};

// Rooms API
export const roomsAPI = {
  // Get all rooms
  getAll: () => api.get('/dashboard/rooms'),

  // Get a single room by ID
  getById: (id) => api.get(`/dashboard/rooms/${id}`),

  // Create a new room
  create: (data) => api.post('/dashboard/rooms', data),

  // Update a room
  update: (id, data) => api.put(`/dashboard/rooms/${id}`, data),

  // Delete a room
  delete: (id) => api.delete(`/dashboard/rooms/${id}`),

  // Check if room number exists
  checkRoomNumber: (roomNumber) => api.get(`/dashboard/rooms/check/${roomNumber}`),

  getPublicRoomTypes: async () => {
    try {
      console.log('Fetching room types...');
      const response = await api.get('/room-types');
      console.log('Room types response:', response);
      return response;
    } catch (error) {
      console.error('Error in getPublicRoomTypes:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        code: error.code
      });

      if (error.response?.data?.message === 'Database connection error') {
        throw new Error('Unable to connect to the server. Please try again later.');
      }

      throw error;
    }
  }
};

// Public API (no authentication required)
export const publicAPI = {
  // Get all public rooms
  getPublicRooms: async () => {
    try {
      const response = await api.get('/rooms');
      return response;
    } catch (error) {
      console.error('Error in getPublicRooms:', error.response || error);
      throw error;
    }
  }
};

export default api; 