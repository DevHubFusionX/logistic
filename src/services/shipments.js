import api from './api';
import { API_ENDPOINTS } from '@/constants';

/**
 * Shipment Service
 * Handles all shipment-related API calls
 */
export const shipmentService = {
    /**
     * Get all shipments with optional filters
     * @param {object} params - { status, page, limit, search }
     * @returns {Promise<{shipments: array, total: number, page: number}>}
     */
    getAll: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = queryString
            ? `${API_ENDPOINTS.SHIPMENTS.LIST}?${queryString}`
            : API_ENDPOINTS.SHIPMENTS.LIST;
        return api.get(endpoint);
    },

    /**
     * Get single shipment by ID
     * @param {string} id 
     * @returns {Promise<object>}
     */
    getById: async (id) => {
        return api.get(API_ENDPOINTS.SHIPMENTS.GET(id));
    },

    /**
     * Create new shipment
     * @param {object} data - Shipment data
     * @returns {Promise<object>}
     */
    create: async (data) => {
        return api.post(API_ENDPOINTS.SHIPMENTS.CREATE, data);
    },

    /**
     * Update existing shipment
     * @param {string} id 
     * @param {object} data 
     * @returns {Promise<object>}
     */
    update: async (id, data) => {
        return api.put(API_ENDPOINTS.SHIPMENTS.UPDATE(id), data);
    },

    /**
     * Delete shipment
     * @param {string} id 
     * @returns {Promise<void>}
     */
    delete: async (id) => {
        return api.delete(API_ENDPOINTS.SHIPMENTS.DELETE(id));
    },

    /**
     * Get shipment history for a user
     * @param {string} userId 
     * @param {object} params - { page, limit }
     * @returns {Promise<{shipments: array, total: number}>}
     */
    getHistory: async (userId, params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = queryString
            ? `/api/users/${userId}/shipments?${queryString}`
            : `/api/users/${userId}/shipments`;
        return api.get(endpoint);
    },

    /**
     * Get shipment statistics
     * @returns {Promise<{total: number, active: number, delivered: number, pending: number}>}
     */
    getStats: async () => {
        return api.get('/api/shipments/stats');
    },

    /**
     * Get shipment statistics for a specific user
     * @param {string} userId
     * @returns {Promise<{total: number, active: number, delivered: number, pending: number}>}
     */
    getUserStats: async (userId) => {
        return api.get(`/api/users/${userId}/shipment-stats`);
    },

    /**
     * Cancel a shipment
     * @param {string} id 
     * @param {string} reason 
     * @returns {Promise<object>}
     */
    cancel: async (id, reason) => {
        return api.post(`/api/shipments/${id}/cancel`, { reason });
    },

    /**
     * Get shipment documents
     * @param {string} id 
     * @returns {Promise<array>}
     */
    getDocuments: async (id) => {
        return api.get(`/api/shipments/${id}/documents`);
    },

    /**
     * Create payment checkout session
     * @param {string} shipmentId 
     * @returns {Promise<{url: string}>}
     */
    createPaymentSession: async (shipmentId) => {
        return api.post('/api/payments/create-checkout-session', { shipmentId });
    }
};

export default shipmentService;
