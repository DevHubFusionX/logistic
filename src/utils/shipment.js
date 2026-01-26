/**
 * Shipment Utilities
 * Shipment-specific helper functions
 */

import { SHIPMENT_STATUS } from '@/constants';

/**
 * Generate random tracking number
 * @returns {string}
 */
export const generateTrackingNumber = () => {
    const prefix = "LOG";
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
};

/**
 * Calculate estimated delivery date
 * @param {string} origin 
 * @param {string} destination 
 * @param {string} serviceType - 'express', 'standard', 'economy'
 * @returns {Date}
 */
export const calculateEstimatedDelivery = (origin, destination, serviceType = 'standard') => {
    const baseDays = {
        express: 1,
        standard: 3,
        economy: 7,
    };
    const days = baseDays[serviceType] || 5;
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + days);
    return deliveryDate;
};

/**
 * Get status color class
 * @param {string} status 
 * @returns {string}
 */
export const getStatusColor = (status) => {
    const colors = {
        pending: "bg-yellow-50 text-yellow-600 border-yellow-100",
        processing: "bg-blue-50 text-blue-600 border-blue-100",
        in_transit: "bg-purple-50 text-purple-600 border-purple-100",
        out_for_delivery: "bg-orange-50 text-orange-600 border-orange-100",
        delivered: "bg-emerald-50 text-emerald-600 border-emerald-100",
        cancelled: "bg-red-50 text-red-600 border-red-100",
        returned: "bg-slate-50 text-slate-600 border-slate-100",
    };
    return colors[status?.toLowerCase()?.replace(/ /g, '_')] || colors.pending;
};

/**
 * Get status badge color (simplified for badges)
 * @param {string} status 
 * @returns {string}
 */
export const getStatusBadgeColor = (status) => {
    const normalizedStatus = status?.toLowerCase()?.replace(/ /g, '_');
    const colors = {
        pending: "yellow",
        processing: "blue",
        in_transit: "purple",
        out_for_delivery: "orange",
        delivered: "green",
        cancelled: "red",
        returned: "gray",
    };
    return colors[normalizedStatus] || "gray";
};

/**
 * Get status icon name
 * @param {string} status 
 * @returns {string}
 */
export const getStatusIcon = (status) => {
    const icons = {
        pending: "Clock",
        processing: "Loader",
        in_transit: "Truck",
        out_for_delivery: "MapPin",
        delivered: "CheckCircle",
        cancelled: "XCircle",
        returned: "RotateCcw",
    };
    return icons[status?.toLowerCase()?.replace(/ /g, '_')] || "Package";
};

/**
 * Calculate shipment progress percentage
 * @param {string} status 
 * @returns {number}
 */
export const getStatusProgress = (status) => {
    const progress = {
        pending: 10,
        processing: 25,
        in_transit: 50,
        out_for_delivery: 75,
        delivered: 100,
        cancelled: 0,
        returned: 100,
    };
    return progress[status?.toLowerCase()?.replace(/ /g, '_')] || 0;
};

/**
 * Check if shipment can be cancelled
 * @param {string} status 
 * @returns {boolean}
 */
export const canCancelShipment = (status) => {
    const cancellableStatuses = ['pending', 'processing'];
    return cancellableStatuses.includes(status?.toLowerCase());
};

/**
 * Check if shipment can be edited
 * @param {string} status 
 * @returns {boolean}
 */
export const canEditShipment = (status) => {
    const editableStatuses = ['pending', 'processing'];
    return editableStatuses.includes(status?.toLowerCase());
};

/**
 * Get shipment type icon
 * @param {string} type 
 * @returns {string}
 */
export const getShipmentTypeIcon = (type) => {
    const icons = {
        electronics: "Laptop",
        documents: "FileText",
        machinery: "Settings",
        textiles: "Shirt",
        food: "Apple",
        fragile: "AlertTriangle",
        default: "Package"
    };
    return icons[type?.toLowerCase()] || icons.default;
};

/**
 * Calculate shipping cost estimate
 * @param {number} weight - Weight in kg
 * @param {number} distance - Distance in km
 * @param {string} serviceType 
 * @returns {number}
 */
export const calculateShippingCost = (weight, distance, serviceType = 'standard') => {
    const baseRate = {
        express: 2.5,
        standard: 1.5,
        economy: 0.8,
    };

    const rate = baseRate[serviceType] || baseRate.standard;
    const weightCost = weight * rate * 5;
    const distanceCost = (distance / 100) * rate * 2;

    return Math.round((weightCost + distanceCost) * 100) / 100;
};

/**
 * Format shipment route
 * @param {string} origin 
 * @param {string} destination 
 * @returns {string}
 */
export const formatRoute = (origin, destination) => {
    return `${origin} → ${destination}`;
};

/**
 * Get readable status label
 * @param {string} status 
 * @returns {string}
 */
export const getStatusLabel = (status) => {
    const labels = {
        pending: "Pending",
        processing: "Processing",
        in_transit: "In Transit",
        out_for_delivery: "Out for Delivery",
        delivered: "Delivered",
        cancelled: "Cancelled",
        returned: "Returned",
    };
    return labels[status?.toLowerCase()?.replace(/ /g, '_')] || status;
};
