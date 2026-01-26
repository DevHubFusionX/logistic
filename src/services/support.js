import api from './api';

/**
 * Support Service
 * Handles all support/ticketing API calls
 */
export const supportService = {
    /**
     * Create new support ticket
     * @param {object} data - { subject, message, category, priority }
     * @returns {Promise<object>}
     */
    createTicket: async (data) => {
        return api.post('/api/support/tickets', data);
    },

    /**
     * Get user's tickets
     * @param {object} params - { status, page, limit }
     * @returns {Promise<{tickets: array, total: number}>}
     */
    getTickets: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return api.get(`/api/support/tickets?${queryString}`);
    },

    /**
     * Get single ticket by ID
     * @param {string} ticketId 
     * @returns {Promise<object>}
     */
    getTicketById: async (ticketId) => {
        return api.get(`/api/support/tickets/${ticketId}`);
    },

    /**
     * Add reply to ticket
     * @param {string} ticketId 
     * @param {string} message 
     * @returns {Promise<object>}
     */
    addReply: async (ticketId, message) => {
        return api.post(`/api/support/tickets/${ticketId}/replies`, { message });
    },

    /**
     * Close a ticket
     * @param {string} ticketId 
     * @returns {Promise<void>}
     */
    closeTicket: async (ticketId) => {
        return api.post(`/api/support/tickets/${ticketId}/close`);
    },

    /**
     * Get FAQs
     * @param {string} category - Optional category filter
     * @returns {Promise<array>}
     */
    getFAQs: async (category = null) => {
        const endpoint = category
            ? `/api/support/faqs?category=${category}`
            : '/api/support/faqs';
        return api.get(endpoint);
    },

    /**
     * Search FAQs
     * @param {string} query 
     * @returns {Promise<array>}
     */
    searchFAQs: async (query) => {
        return api.get(`/api/support/faqs/search?q=${encodeURIComponent(query)}`);
    },

    /**
     * Get contact information
     * @returns {Promise<object>}
     */
    getContactInfo: async () => {
        return api.get('/api/support/contact');
    },

    /**
     * Submit contact form
     * @param {object} data - { name, email, subject, message }
     * @returns {Promise<{message: string}>}
     */
    submitContactForm: async (data) => {
        return api.post('/api/support/contact', data);
    },

    /**
     * Start live chat session
     * @returns {Promise<{sessionId: string, agentName: string}>}
     */
    startLiveChat: async () => {
        return api.post('/api/support/chat/start');
    },

    /**
     * Send chat message
     * @param {string} sessionId 
     * @param {string} message 
     * @returns {Promise<object>}
     */
    sendChatMessage: async (sessionId, message) => {
        return api.post(`/api/support/chat/${sessionId}/message`, { message });
    }
};

export default supportService;
