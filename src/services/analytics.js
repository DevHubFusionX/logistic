import api from './api';

/**
 * Analytics Service
 * Handles all analytics/reporting API calls
 */
export const analyticsService = {
    /**
     * Get company valuation and overview
     * @param {string} timeRange - 'week', 'month', 'year'
     * @returns {Promise<{valuation: number, change: number, trend: array}>}
     */
    getValuation: async (timeRange = 'month') => {
        return api.get(`/api/analytics/valuation?range=${timeRange}`);
    },

    /**
     * Get revenue analytics
     * @param {object} params - { startDate, endDate, groupBy }
     * @returns {Promise<{total: number, data: array}>}
     */
    getRevenue: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return api.get(`/api/analytics/revenue?${queryString}`);
    },

    /**
     * Get expense breakdown
     * @param {string} timeRange 
     * @returns {Promise<{total: number, categories: array}>}
     */
    getExpenses: async (timeRange = 'month') => {
        return api.get(`/api/analytics/expenses?range=${timeRange}`);
    },

    /**
     * Get profit margin data
     * @param {string} timeRange 
     * @returns {Promise<{margin: number, grossProfit: number}>}
     */
    getProfitMargin: async (timeRange = 'month') => {
        return api.get(`/api/analytics/profit-margin?range=${timeRange}`);
    },

    /**
     * Get regional performance data
     * @returns {Promise<array>}
     */
    getRegionalPerformance: async () => {
        return api.get('/api/analytics/regional');
    },

    /**
     * Get shipment statistics
     * @param {string} timeRange 
     * @returns {Promise<{total: number, completed: number, customers: number, returns: number}>}
     */
    getShipmentStats: async (timeRange = 'month') => {
        return api.get(`/api/analytics/shipments?range=${timeRange}`);
    },

    /**
     * Get shipment error summary
     * @param {string} timeRange 
     * @returns {Promise<{errorRate: number, data: array}>}
     */
    getErrorSummary: async (timeRange = 'week') => {
        return api.get(`/api/analytics/errors?range=${timeRange}`);
    },

    /**
     * Get fleet utilization metrics
     * @returns {Promise<{utilized: number, total: number, onRoad: number}>}
     */
    getFleetUtilization: async () => {
        return api.get('/api/analytics/fleet-utilization');
    },

    /**
     * Get live tracking overview
     * @returns {Promise<{activeShipments: number, shipments: array}>}
     */
    getLiveTrackingOverview: async () => {
        return api.get('/api/analytics/live-tracking');
    },

    /**
     * Generate report
     * @param {string} reportType - 'revenue', 'expenses', 'performance', 'fleet'
     * @param {object} params - { startDate, endDate, format }
     * @returns {Promise<{url: string}>}
     */
    generateReport: async (reportType, params = {}) => {
        return api.post(`/api/analytics/reports/${reportType}`, params);
    },

    /**
     * Get dashboard summary (all key metrics)
     * @returns {Promise<object>}
     */
    getDashboardSummary: async () => {
        return api.get('/api/analytics/dashboard');
    },

    /**
     * Get customer growth metrics
     * @param {string} timeRange 
     * @returns {Promise<{newCustomers: number, churnRate: number, retention: number}>}
     */
    getCustomerMetrics: async (timeRange = 'month') => {
        return api.get(`/api/analytics/customers?range=${timeRange}`);
    },

    /**
     * Get delivery performance metrics
     * @returns {Promise<{onTimeRate: number, avgDeliveryTime: number}>}
     */
    getDeliveryPerformance: async () => {
        return api.get('/api/analytics/delivery-performance');
    }
};

export default analyticsService;
