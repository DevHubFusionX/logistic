"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

/**
 * ProtectedRoute Component
 * Wraps pages that require authentication
 * Redirects to login if not authenticated
 * Optionally restricts by role
 */
export default function ProtectedRoute({
    children,
    requiredRole = null,
    redirectTo = "/login"
}) {
    const router = useRouter();
    const { user, loading, isAuthenticated } = useAuth();

    useEffect(() => {
        if (!loading) {
            // Not authenticated - redirect to login
            if (!isAuthenticated) {
                router.push(redirectTo);
                return;
            }

            // Role check if required
            if (requiredRole) {
                const userRole = user?.role?.toLowerCase();
                const required = requiredRole.toLowerCase();

                if (userRole !== required) {
                    // Wrong role - redirect to appropriate dashboard
                    if (userRole === "admin") {
                        router.push("/admin/overview");
                    } else {
                        router.push("/user/overview");
                    }
                }
            }
        }
    }, [loading, isAuthenticated, user, requiredRole, router, redirectTo]);

    // Show loading while checking auth
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-[#1E3A8A] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-slate-500 font-medium">Verifying access...</p>
                </div>
            </div>
        );
    }

    // Not authenticated - don't render children
    if (!isAuthenticated) {
        return null;
    }

    // Wrong role - don't render children
    if (requiredRole) {
        const userRole = user?.role?.toLowerCase();
        if (userRole !== requiredRole.toLowerCase()) {
            return null;
        }
    }

    return children;
}
