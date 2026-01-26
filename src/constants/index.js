// API endpoints
export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: "/api/auth/login",
        REGISTER: "/api/auth/register",
        LOGOUT: "/api/auth/logout",
        FORGOT_PASSWORD: "/api/auth/forgot-password",
    },
    SHIPMENTS: {
        LIST: "/api/shipments",
        CREATE: "/api/shipments",
        GET: (id) => `/api/shipments/${id}`,
        UPDATE: (id) => `/api/shipments/${id}`,
        DELETE: (id) => `/api/shipments/${id}`,
    },
    TRACKING: {
        TRACK: (trackingNumber) => `/api/tracking/${trackingNumber}`,
    },
    USERS: {
        LIST: "/api/users",
        GET: (id) => `/api/users/${id}`,
        UPDATE: (id) => `/api/users/${id}`,
    },
};

// Navigation links
export const NAV_LINKS = {
    main: [
        { href: "/", label: "Home" },
        { href: "/services", label: "Services" },
        { href: "/about", label: "About" },
        { href: "/pricing", label: "Pricing" },
        { href: "/contact", label: "Contact" },
    ],
    admin: [
        { href: "/admin/overview", label: "Overview", icon: "dashboard" },
        { href: "/admin/shipments", label: "Shipments", icon: "package" },
        { href: "/admin/users", label: "Users", icon: "users" },
        { href: "/admin/drivers", label: "Drivers", icon: "truck" },
        { href: "/admin/analytics", label: "Analytics", icon: "chart" },
        { href: "/admin/settings", label: "Settings", icon: "settings" },
    ],
    user: [
        { href: "/user/overview", label: "Dashboard", icon: "home" },
        { href: "/user/shipments", label: "My Shipments", icon: "package" },
        { href: "/user/tracking", label: "Track Shipment", icon: "search" },
        { href: "/user/profile", label: "Profile", icon: "user" },
        { href: "/user/support", label: "Support", icon: "help" },
    ],
};

// Shipment statuses
export const SHIPMENT_STATUS = {
    PENDING: "pending",
    PROCESSING: "processing",
    IN_TRANSIT: "in_transit",
    OUT_FOR_DELIVERY: "out_for_delivery",
    DELIVERED: "delivered",
    CANCELLED: "cancelled",
    RETURNED: "returned",
};

// User roles
export const USER_ROLES = {
    ADMIN: "admin",
    USER: "user",
    DRIVER: "driver",
};
