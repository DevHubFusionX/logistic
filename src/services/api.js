const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://logi-backend.onrender.com";

// Generic fetch wrapper
async function fetchAPI(endpoint, options = {}) {
    const defaultHeaders = {
        "Content-Type": "application/json",
    };

    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
        defaultHeaders.Authorization = `Bearer ${token}`;
    }

    const config = {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers,
        },
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

    if (!response.ok) {
        const error = await response.json().catch(() => ({}));

        // Handle authentication errors - clear token and redirect to login
        if (response.status === 401 || error.message?.toLowerCase().includes('token')) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            // Only redirect if we're in the browser and not already on login/auth pages
            if (typeof window !== 'undefined' && !window.location.pathname.includes('/login') && !window.location.pathname.includes('/auth')) {
                window.location.href = '/login';
                return;
            }
        }

        throw new Error(error.message || "An error occurred");
    }

    return response.json();
}

// API service methods
export const api = {
    get: (endpoint) => fetchAPI(endpoint, { method: "GET" }),
    post: (endpoint, data) => fetchAPI(endpoint, { method: "POST", body: JSON.stringify(data) }),
    put: (endpoint, data) => fetchAPI(endpoint, { method: "PUT", body: JSON.stringify(data) }),
    patch: (endpoint, data) => fetchAPI(endpoint, { method: "PATCH", body: JSON.stringify(data) }),
    delete: (endpoint) => fetchAPI(endpoint, { method: "DELETE" }),
};

export default api;
