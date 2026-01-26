import api from './api';

/**
 * Drivers Service
 * Handles all driver/fleet management API calls
 */
export const driversService = {
    /**
     * Get all drivers with optional filters
     * @param {object} params - { status, page, limit, search }
     * @returns {Promise<{drivers: array, total: number}>}
     */
    getAll: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = queryString
            ? `/api/drivers?${queryString}`
            : '/api/drivers';
        return api.get(endpoint);
    },

    /**
     * Get single driver by ID
     * @param {string} id 
     * @returns {Promise<object>}
     */
    getById: async (id) => {
        return api.get(`/api/drivers/${id}`);
    },

    /**
     * Create new driver
     * @param {object} data - Driver registration data
     * @returns {Promise<object>}
     */
    create: async (data) => {
        return api.post('/api/drivers', data);
    },

    /**
     * Update driver
     * @param {string} id 
     * @param {object} data 
     * @returns {Promise<object>}
     */
    update: async (id, data) => {
        return api.put(`/api/drivers/${id}`, data);
    },

    /**
     * Delete/deactivate driver
     * @param {string} id 
     * @returns {Promise<void>}
     */
    delete: async (id) => {
        return api.delete(`/api/drivers/${id}`);
    },

    /**
     * Suspend a driver
     * @param {string} id 
     * @param {string} reason 
     * @returns {Promise<object>}
     */
    suspend: async (id, reason) => {
        return api.post(`/api/drivers/${id}/suspend`, { reason });
    },

    /**
     * Reactivate a suspended driver
     * @param {string} id 
     * @returns {Promise<object>}
     */
    reactivate: async (id) => {
        return api.post(`/api/drivers/${id}/reactivate`);
    },

    /**
     * Get driver statistics
     * @returns {Promise<{total: number, active: number, available: number, maintenance: number}>}
     */
    getStats: async () => {
        return api.get('/api/drivers/stats');
    },

    /**
     * Get driver's current route
     * @param {string} driverId 
     * @returns {Promise<object>}
     */
    getRoute: async (driverId) => {
        return api.get(`/api/drivers/${driverId}/route`);
    },

    /**
     * Assign vehicle to driver
     * @param {string} driverId 
     * @param {string} vehicleId 
     * @returns {Promise<object>}
     */
    assignVehicle: async (driverId, vehicleId) => {
        return api.post(`/api/drivers/${driverId}/vehicle`, { vehicleId });
    },

    /**
     * Get driver performance metrics
     * @param {string} driverId 
     * @param {object} params - { startDate, endDate }
     * @returns {Promise<object>}
     */
    getPerformance: async (driverId, params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return api.get(`/api/drivers/${driverId}/performance?${queryString}`);
    },

    /**
     * Verify driver identity
     * @param {string} driverId 
     * @returns {Promise<object>}
     */
    verifyId: async (driverId) => {
        return api.post(`/api/drivers/${driverId}/verify`);
    },

    /**
     * Get available vehicles
     * @returns {Promise<array>}
     */
    getAvailableVehicles: async () => {
        return api.get('/api/vehicles/available');
    }
};

export default driversService;
