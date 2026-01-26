/**
 * Formatting Utilities
 * Date, currency, and text formatting functions
 */

/**
 * Format date to readable string
 * @param {Date|string} date 
 * @param {object} options - Intl.DateTimeFormat options
 * @returns {string}
 */
export const formatDate = (date, options = {}) => {
    const defaultOptions = {
        year: "numeric",
        month: "long",
        day: "numeric",
        ...options
    };
    return new Date(date).toLocaleDateString("en-US", defaultOptions);
};

/**
 * Format date with time
 * @param {Date|string} date 
 * @returns {string}
 */
export const formatDateTime = (date) => {
    return new Date(date).toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
};

/**
 * Format time only
 * @param {Date|string} date 
 * @returns {string}
 */
export const formatTime = (date) => {
    return new Date(date).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });
};

/**
 * Format relative time (e.g., "2 hours ago")
 * @param {Date|string} date 
 * @returns {string}
 */
export const formatRelativeTime = (date) => {
    const now = new Date();
    const past = new Date(date);
    const diffMs = now - past;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return formatDate(date);
};

/**
 * Format currency
 * @param {number} amount 
 * @param {string} currency 
 * @returns {string}
 */
export const formatCurrency = (amount, currency = "USD") => {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency,
    }).format(amount);
};

/**
 * Format large numbers with abbreviations
 * @param {number} num 
 * @returns {string}
 */
export const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
};

/**
 * Truncate text with ellipsis
 * @param {string} text 
 * @param {number} maxLength 
 * @returns {string}
 */
export const truncateText = (text, maxLength = 100) => {
    if (!text || text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
};

/**
 * Capitalize first letter
 * @param {string} str 
 * @returns {string}
 */
export const capitalize = (str) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Format tracking number for display
 * @param {string} trackingNumber 
 * @returns {string}
 */
export const formatTrackingNumber = (trackingNumber) => {
    if (!trackingNumber) return "";
    // Add spaces every 4 characters for readability
    return trackingNumber.replace(/(.{4})/g, '$1 ').trim();
};

/**
 * Format phone number
 * @param {string} phone 
 * @returns {string}
 */
export const formatPhoneNumber = (phone) => {
    if (!phone) return "";
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    if (cleaned.length === 11) {
        return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
    }
    return phone;
};

/**
 * Format weight with unit
 * @param {number} weight 
 * @param {string} unit 
 * @returns {string}
 */
export const formatWeight = (weight, unit = "kg") => {
    return `${weight.toFixed(1)} ${unit}`;
};

/**
 * Format distance
 * @param {number} distance 
 * @param {string} unit 
 * @returns {string}
 */
export const formatDistance = (distance, unit = "km") => {
    if (distance >= 1000 && unit === "m") {
        return `${(distance / 1000).toFixed(1)} km`;
    }
    return `${distance.toFixed(1)} ${unit}`;
};
