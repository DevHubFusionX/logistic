/**
 * Validation Utilities
 * Form validation and data verification functions
 */

/**
 * Validate email address
 * @param {string} email 
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
    if (!email) return false;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate phone number
 * @param {string} phone 
 * @returns {boolean}
 */
export const isValidPhone = (phone) => {
    if (!phone) return false;
    const phoneRegex = /^\+?[\d\s-()]{10,}$/;
    return phoneRegex.test(phone);
};

/**
 * Validate tracking number format
 * @param {string} trackingNumber 
 * @returns {boolean}
 */
export const isValidTrackingNumber = (trackingNumber) => {
    if (!trackingNumber) return false;
    // Format: XXX-XXXXXX-XXXXXX or similar
    const trackingRegex = /^[A-Z]{2,4}[-]?[A-Z0-9]{6,}[-]?[A-Z0-9]{0,6}$/i;
    return trackingRegex.test(trackingNumber.replace(/\s/g, ''));
};

/**
 * Validate password strength
 * @param {string} password 
 * @returns {{valid: boolean, errors: string[]}}
 */
export const validatePassword = (password) => {
    const errors = [];

    if (!password || password.length < 8) {
        errors.push("Password must be at least 8 characters");
    }
    if (!/[A-Z]/.test(password)) {
        errors.push("Password must contain an uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
        errors.push("Password must contain a lowercase letter");
    }
    if (!/[0-9]/.test(password)) {
        errors.push("Password must contain a number");
    }

    return {
        valid: errors.length === 0,
        errors
    };
};

/**
 * Validate postal/zip code
 * @param {string} code 
 * @param {string} country 
 * @returns {boolean}
 */
export const isValidPostalCode = (code, country = "US") => {
    if (!code) return false;

    const patterns = {
        US: /^\d{5}(-\d{4})?$/,
        UK: /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i,
        CA: /^[A-Z]\d[A-Z]\s*\d[A-Z]\d$/i,
        DE: /^\d{5}$/,
        FR: /^\d{5}$/
    };

    const pattern = patterns[country] || patterns.US;
    return pattern.test(code);
};

/**
 * Validate required fields in an object
 * @param {object} data 
 * @param {string[]} requiredFields 
 * @returns {{valid: boolean, missingFields: string[]}}
 */
export const validateRequired = (data, requiredFields) => {
    const missingFields = requiredFields.filter(field => {
        const value = data[field];
        return value === undefined || value === null || value === '';
    });

    return {
        valid: missingFields.length === 0,
        missingFields
    };
};

/**
 * Validate shipment form data
 * @param {object} data 
 * @returns {{valid: boolean, errors: object}}
 */
export const validateShipmentForm = (data) => {
    const errors = {};

    // Required fields
    const required = ['origin', 'destination', 'weight', 'senderName', 'senderPhone', 'recipientName', 'recipientPhone'];
    const { valid, missingFields } = validateRequired(data, required);

    if (!valid) {
        missingFields.forEach(field => {
            errors[field] = `${field.replace(/([A-Z])/g, ' $1').trim()} is required`;
        });
    }

    // Validate email if provided
    if (data.senderEmail && !isValidEmail(data.senderEmail)) {
        errors.senderEmail = "Invalid email address";
    }
    if (data.recipientEmail && !isValidEmail(data.recipientEmail)) {
        errors.recipientEmail = "Invalid email address";
    }

    // Validate phones
    if (data.senderPhone && !isValidPhone(data.senderPhone)) {
        errors.senderPhone = "Invalid phone number";
    }
    if (data.recipientPhone && !isValidPhone(data.recipientPhone)) {
        errors.recipientPhone = "Invalid phone number";
    }

    // Validate weight
    if (data.weight && (isNaN(data.weight) || data.weight <= 0)) {
        errors.weight = "Weight must be a positive number";
    }

    return {
        valid: Object.keys(errors).length === 0,
        errors
    };
};

/**
 * Check if value is empty
 * @param {any} value 
 * @returns {boolean}
 */
export const isEmpty = (value) => {
    if (value === null || value === undefined) return true;
    if (typeof value === 'string') return value.trim() === '';
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
};

/**
 * Validate date is in the future
 * @param {Date|string} date 
 * @returns {boolean}
 */
export const isFutureDate = (date) => {
    return new Date(date) > new Date();
};

/**
 * Validate date is in the past
 * @param {Date|string} date 
 * @returns {boolean}
 */
export const isPastDate = (date) => {
    return new Date(date) < new Date();
};
