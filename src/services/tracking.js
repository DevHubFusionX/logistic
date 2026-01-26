import api from './api';
import { API_ENDPOINTS } from '@/constants';

/**
 * Tracking Service
 * Handles all tracking-related API calls
 */
export const trackingService = {
    /**
     * Track shipment by tracking number
     * @param {string} trackingNumber 
     * @returns {Promise<object>}
     */
    track: async (trackingNumber) => {
        return api.get(API_ENDPOINTS.TRACKING.TRACK(trackingNumber));
    },

    /**
     * Get detailed timeline for a shipment
     * @param {string} shipmentId 
     * @returns {Promise<array>}
     */
    getTimeline: async (shipmentId) => {
        return api.get(`/api/tracking/${shipmentId}/timeline`);
    },

    /**
     * Get live location of shipment
     * @param {string} shipmentId 
     * @returns {Promise<{lat: number, lng: number, lastUpdated: string}>}
     */
    getLiveLocation: async (shipmentId) => {
        return api.get(`/api/tracking/${shipmentId}/location`);
    },

    /**
     * Get driver information for a shipment
     * @param {string} shipmentId 
     * @returns {Promise<object>}
     */
    getDriver: async (shipmentId) => {
        return api.get(`/api/tracking/${shipmentId}/driver`);
    },

    /**
     * Get estimated time of arrival
     * @param {string} shipmentId 
     * @returns {Promise<{eta: string, distance: number}>}
     */
    getETA: async (shipmentId) => {
        return api.get(`/api/tracking/${shipmentId}/eta`);
    },

    /**
     * Subscribe to tracking updates (returns endpoint for SSE/WebSocket)
     * @param {string} shipmentId 
     * @returns {string}
     */
    getUpdatesEndpoint: (shipmentId) => {
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || '';
        return `${baseUrl}/api/tracking/${shipmentId}/stream`;
    },

    /**
     * Get all active shipments being tracked
     * @returns {Promise<array>}
     */
    getActiveShipments: async () => {
        return api.get('/api/tracking/active');
    },

    /**
     * Get tracking history for a shipment
     * @param {string} shipmentId 
     * @returns {Promise<array>}
     */
    getHistory: async (shipmentId) => {
        return api.get(`/api/tracking/${shipmentId}/history`);
    }
};

export default trackingService;
