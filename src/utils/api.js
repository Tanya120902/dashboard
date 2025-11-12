import axios from 'axios';

/**
 * API Utility
 * Centralized API configuration with interceptors
 * TODO: Update baseURL with actual production URL
 */

// Create axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.reboo8.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor - Add auth token
api.interceptors.request.use(
  (config) => {
    // TODO: Implement actual token retrieval logic
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response) {
      switch (error.response.status) {
        case 401:
          // Unauthorized - redirect to login
          console.error('Unauthorized access - redirecting to login');
          // TODO: Implement redirect to login
          // window.location.href = '/login';
          break;
        case 403:
          console.error('Forbidden access');
          break;
        case 404:
          console.error('Resource not found');
          break;
        case 500:
          console.error('Internal server error');
          break;
        default:
          console.error('API Error:', error.response.status);
      }
    } else if (error.request) {
      console.error('Network error - no response received');
    } else {
      console.error('Error setting up request:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * API Service Functions
 * Each function corresponds to a backend endpoint
 */

export const agentAPI = {
  // Get agent profile
  getProfile: async () => {
    try {
      const response = await api.get('/api/agent/profile');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get hours worked data
  getHours: async () => {
    try {
      const response = await api.get('/api/agent/hours');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get assessment scores
  getAssessmentScore: async () => {
    try {
      const response = await api.get('/api/agent/assessment-score');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get earnings data
  getEarnings: async () => {
    try {
      const response = await api.get('/api/agent/earnings');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get projects
  getProjects: async () => {
    try {
      const response = await api.get('/api/agent/projects');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get certifications
  getCertifications: async () => {
    try {
      const response = await api.get('/api/agent/certifications');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get notifications
  getNotifications: async () => {
    try {
      const response = await api.get('/api/agent/notifications');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Mark notification as read
  markNotificationRead: async (notificationId) => {
    try {
      const response = await api.patch(`/api/agent/notifications/${notificationId}/read`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Generate invoice
  generateInvoice: async (month, year) => {
    try {
      const response = await api.post('/api/agent/earnings/invoice', { month, year });
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

export default api;
