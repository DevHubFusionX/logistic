import api from './api';
import { API_ENDPOINTS } from '@/constants';

/**
 * User Service
 * Handles all user-related API calls
 */
export const userService = {
    /**
     * Get all users (admin only)
     * @param {object} params - { page, limit, search, role }
     * @returns {Promise<{users: array, total: number}>}
     */
    getAll: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = queryString
            ? `${API_ENDPOINTS.USERS.LIST}?${queryString}`
            : API_ENDPOINTS.USERS.LIST;
        return api.get(endpoint);
    },

    /**
     * Get user by ID
     * @param {string} id 
     * @returns {Promise<object>}
     */
    getById: async (id) => {
        return api.get(API_ENDPOINTS.USERS.GET(id));
    },

    /**
     * Update user profile
     * @param {string} id 
     * @param {object} data 
     * @returns {Promise<object>}
     */
    update: async (id, data) => {
        return api.put(API_ENDPOINTS.USERS.UPDATE(id), data);
    },

    /**
     * Get current user's profile
     * @returns {Promise<object>}
     */
    getProfile: async () => {
        return api.get('/api/users/profile');
    },

    /**
     * Update current user's profile
     * @param {object} data 
     * @returns {Promise<object>}
     */
    updateProfile: async (data) => {
        return api.put('/api/users/profile', data);
    },

    /**
     * Change user password
     * @param {string} currentPassword 
     * @param {string} newPassword 
     * @returns {Promise<{message: string}>}
     */
    changePassword: async (currentPassword, newPassword) => {
        return api.post('/api/users/change-password', { currentPassword, newPassword });
    },

    /**
     * Upload profile picture
     * @param {File} file 
     * @returns {Promise<{url: string}>}
     */
    uploadAvatar: async (file) => {
        const formData = new FormData();
        formData.append('avatar', file);
        return api.post('/api/users/avatar', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },

    /**
     * Get user notifications
     * @param {object} params - { page, limit, unreadOnly }
     * @returns {Promise<{notifications: array, unreadCount: number}>}
     */
    getNotifications: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return api.get(`/api/users/notifications?${queryString}`);
    },

    /**
     * Mark notification as read
     * @param {string} notificationId 
     * @returns {Promise<void>}
     */
    markNotificationRead: async (notificationId) => {
        return api.post(`/api/users/notifications/${notificationId}/read`);
    },

    /**
     * Get user's saved addresses
     * @returns {Promise<array>}
     */
    getAddresses: async () => {
        return api.get('/api/users/addresses');
    },

    /**
     * Add new address
     * @param {object} address 
     * @returns {Promise<object>}
     */
    addAddress: async (address) => {
        return api.post('/api/users/addresses', address);
    },

    /**
     * Delete address
     * @param {string} addressId 
     * @returns {Promise<void>}
     */
    deleteAddress: async (addressId) => {
        return api.delete(`/api/users/addresses/${addressId}`);
    }
};

export default userService;
