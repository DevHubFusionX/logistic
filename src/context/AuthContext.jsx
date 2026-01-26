"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { authService } from "@/services";

const AuthContext = createContext(null);

/**
 * Auth Provider
 * Manages authentication state across the application
 */
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Check for stored user session on mount
    useEffect(() => {
        const initAuth = async () => {
            try {
                const token = localStorage.getItem("token");
                const storedUser = localStorage.getItem("user");

                if (token) {
                    // Verify token with server
                    try {
                        const currentUser = await authService.getCurrentUser();
                        setUser(currentUser);
                        localStorage.setItem("user", JSON.stringify(currentUser));
                    } catch (err) {
                        console.error("Token verification failed:", err);
                        localStorage.removeItem("token");
                        localStorage.removeItem("user");
                        setUser(null);
                    }
                } else if (storedUser) {
                    setUser(JSON.parse(storedUser));
                }
            } catch (err) {
                console.error("Failed to initialize auth:", err);
            } finally {
                setLoading(false);
            }
        };
        initAuth();
    }, []);

    /**
     * Login user
     */
    const login = useCallback(async (email, password) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authService.login(email, password);
            const userData = response.user || { email, role: "user" };
            setUser(userData);
            localStorage.setItem("user", JSON.stringify(userData));
            return { success: true, user: userData };
        } catch (err) {
            const errorMessage = err.message || "Login failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Logout user
     */
    const logout = useCallback(async () => {
        try {
            await authService.logout();
        } catch (err) {
            console.error("Logout error:", err);
        } finally {
            setUser(null);
            localStorage.removeItem("user");
            localStorage.removeItem("token");
        }
    }, []);

    /**
     * Register new user
     */
    const register = useCallback(async (userData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await authService.register(userData);
            if (response.token && response.user) {
                // If auto-logged in (email confirmation off)
                const userWithRole = { ...response.user, role: response.user.role || "user" };
                setUser(userWithRole);
                localStorage.setItem("user", JSON.stringify(userWithRole));
                localStorage.setItem("token", response.token);
            }
            return { success: true, message: response.message, data: response };
        } catch (err) {
            const errorMessage = err.message || "Registration failed";
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Request password reset
     */
    const forgotPassword = useCallback(async (email) => {
        setLoading(true);
        try {
            await authService.forgotPassword(email);
            return { success: true };
        } catch (err) {
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Check if user is authenticated
     */
    const isAuthenticated = !!user;

    /**
     * Check if user has specific role
     */
    const hasRole = useCallback((role) => {
        return user?.role === role;
    }, [user]);

    /**
     * Refresh current user data
     */
    const refreshUser = useCallback(async () => {
        try {
            const currentUser = await authService.getCurrentUser();
            setUser(currentUser);
            localStorage.setItem("user", JSON.stringify(currentUser));
            return { success: true, user: currentUser };
        } catch (err) {
            console.error("Failed to refresh user:", err);
            return { success: false, error: err.message };
        }
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                error,
                isAuthenticated,
                login,
                logout,
                register,
                forgotPassword,
                hasRole,
                refreshUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

/**
 * Hook to use auth context
 */
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}

export default AuthContext;
