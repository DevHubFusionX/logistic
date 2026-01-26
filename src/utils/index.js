/**
 * Utils Barrel Export
 * Central export point for all utility functions
 */

// Formatting utilities
export {
    formatDate,
    formatDateTime,
    formatTime,
    formatRelativeTime,
    formatCurrency,
    formatNumber,
    truncateText,
    capitalize,
    formatTrackingNumber,
    formatPhoneNumber,
    formatWeight,
    formatDistance
} from './formatting';

// Validation utilities
export {
    isValidEmail,
    isValidPhone,
    isValidTrackingNumber,
    validatePassword,
    isValidPostalCode,
    validateRequired,
    validateShipmentForm,
    isEmpty,
    isFutureDate,
    isPastDate
} from './validation';

// Shipment utilities
export {
    generateTrackingNumber,
    calculateEstimatedDelivery,
    getStatusColor,
    getStatusBadgeColor,
    getStatusIcon,
    getStatusProgress,
    canCancelShipment,
    canEditShipment,
    getShipmentTypeIcon,
    calculateShippingCost,
    formatRoute,
    getStatusLabel
} from './shipment';
