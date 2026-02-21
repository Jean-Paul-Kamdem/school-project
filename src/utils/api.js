// src/utils/api.js
// Complete API integration for CamEdu Guide

import axios from 'axios';

// Base API URL - Change this when deploying to production
const API_BASE_URL = 'http://localhost/camedu-api/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ============================================
// AUTHENTICATION APIs
// ============================================

export const authAPI = {
  // Register new user
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register.php', userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Registration failed' };
    }
  },

  // Login user
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login.php', credentials);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Login failed' };
    }
  },
};

// ============================================
// SCHOOLS APIs
// ============================================

export const schoolsAPI = {
  // Get list of schools with filters
  getSchools: async (filters = {}) => {
    try {
      const response = await api.get('/schools/list.php', {
        params: {
          type: filters.type || '',
          region: filters.region || '',
          search: filters.search || '',
          lang: filters.lang || 'en'
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch schools' };
    }
  },

  // Get detailed information about a specific school
  getSchoolDetail: async (schoolId, lang = 'en') => {
    try {
      const response = await api.get('/schools/detail.php', {
        params: { id: schoolId, lang }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch school details' };
    }
  },

  // Save/favorite a school (toggle)
  saveSchool: async (userId, schoolId) => {
    try {
      const response = await api.post('/schools/save.php', {
        user_id: userId,
        school_id: schoolId
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to save school' };
    }
  },
};

// ============================================
// JOBS APIs
// ============================================

export const jobsAPI = {
  // Get list of job listings
  getJobs: async (filters = {}) => {
    try {
      const response = await api.get('/jobs/list.php', {
        params: {
          region: filters.region || '',
          job_type: filters.job_type || '',
          search: filters.search || '',
          lang: filters.lang || 'en'
        }
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to fetch jobs' };
    }
  },
};

// ============================================
// APPLICATIONS APIs
// ============================================

export const applicationsAPI = {
  // Submit application to a school
  createApplication: async (applicationData) => {
    try {
      const response = await api.post('/applications/create.php', applicationData);
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: 'Failed to submit application' };
    }
  },
};

// ============================================
// HELPER FUNCTIONS
// ============================================

// Set authorization token (for future JWT implementation)
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};

// Handle API errors consistently
export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error
    return error.response.data.message || 'An error occurred';
  } else if (error.request) {
    // Request made but no response
    return 'Server is not responding. Please try again later.';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
};

export default api;