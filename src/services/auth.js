import api from './api';
import { API_ENDPOINTS } from '@/constants';

/**
 * Authentication Service
 * Handles all auth-related API calls
 */
export const authService = {
    /**
     * Login user with email and password
     * @param {string} email 
     * @param {string} password 
     * @returns {Promise<{user: object, token: string}>}
     */
    login: async (email, password) => {
        const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, { email, password });
        if (response.token) {
            localStorage.setItem('token', response.token);
        }
        return response;
    },

    /**
     * Register new user
     * @param {object} userData - { email, password, firstName, lastName, phone }
     * @returns {Promise<{user: object, token: string}>}
     */
    register: async (userData) => {
        const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, userData);
        if (response.token) {
            localStorage.setItem('token', response.token);
        }
        return response;
    },

    /**
     * Logout current user
     * @returns {Promise<void>}
     */
    logout: async () => {
        try {
            await api.post(API_ENDPOINTS.AUTH.LOGOUT);
        } finally {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
        }
    },

    /**
     * Request password reset email
     * @param {string} email 
     * @returns {Promise<{message: string}>}
     */
    forgotPassword: async (email) => {
        return api.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
    },

    /**
     * Get current authenticated user
     * @returns {Promise<object>}
     */
    getCurrentUser: async () => {
        return api.get('/api/auth/me');
    },

    /**
     * Check if user is authenticated
     * @returns {boolean}
     */
    isAuthenticated: () => {
        return typeof window !== 'undefined' && !!localStorage.getItem('token');
    },

    /**
     * Get stored token
     * @returns {string|null}
     */
    getToken: () => {
        return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    }
};

export default authService;
