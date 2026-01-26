/**
 * Pricing Service
 * Handles pricing-related API calls
 */

import api from './api';

export const pricingService = {
    /**
     * Get all pricing configurations
     * @returns {Promise<Array>} List of pricing configs
     */
    getAll: () => api.get('/api/pricing'),

    /**
     * Calculate estimated price for a shipment
     * @param {Object} params - Pricing parameters
     * @param {string} params.serviceType - Service type (standard, express, priority)
     * @param {number} params.weight - Package weight in kg
     * @param {number} [params.distance] - Distance in km (optional)
     * @returns {Promise<Object>} Calculated price details
     */
    calculate: ({ serviceType, weight, distance }) =>
        api.post('/api/pricing/calculate', { serviceType, weight, distance }),
};

export default pricingService;
