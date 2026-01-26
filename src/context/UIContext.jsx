"use client";

import { createContext, useContext, useState, useCallback } from "react";

const UIContext = createContext(null);

/**
 * UI Provider
 * Manages global UI state (modals, sidebar, toasts)
 */
export function UIProvider({ children }) {
    // Sidebar state
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

    // Modal state
    const [modals, setModals] = useState({
        booking: false,
        shipmentDetail: false,
        shipmentEdit: false,
        customer: false,
        confirmation: false
    });
    const [modalData, setModalData] = useState(null);

    // Toast notifications
    const [toasts, setToasts] = useState([]);

    // Loading overlays
    const [globalLoading, setGlobalLoading] = useState(false);

    /**
     * Open a specific modal
     */
    const openModal = useCallback((modalName, data = null) => {
        setModals(prev => ({ ...prev, [modalName]: true }));
        setModalData(data);
    }, []);

    /**
     * Close a specific modal
     */
    const closeModal = useCallback((modalName) => {
        setModals(prev => ({ ...prev, [modalName]: false }));
        setModalData(null);
    }, []);

    /**
     * Close all modals
     */
    const closeAllModals = useCallback(() => {
        setModals({
            booking: false,
            shipmentDetail: false,
            shipmentEdit: false,
            customer: false,
            confirmation: false
        });
        setModalData(null);
    }, []);

    /**
     * Toggle sidebar
     */
    const toggleSidebar = useCallback(() => {
        setSidebarOpen(prev => !prev);
    }, []);

    /**
     * Toggle sidebar collapsed state
     */
    const toggleSidebarCollapse = useCallback(() => {
        setSidebarCollapsed(prev => !prev);
    }, []);

    /**
     * Show toast notification
     */
    const showToast = useCallback((message, type = "info", duration = 5000) => {
        const id = Date.now();
        const toast = { id, message, type };

        setToasts(prev => [...prev, toast]);

        if (duration > 0) {
            setTimeout(() => {
                setToasts(prev => prev.filter(t => t.id !== id));
            }, duration);
        }

        return id;
    }, []);

    /**
     * Remove a specific toast
     */
    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    }, []);

    /**
     * Helper methods for common toast types
     */
    const toast = {
        success: (msg) => showToast(msg, "success"),
        error: (msg) => showToast(msg, "error"),
        warning: (msg) => showToast(msg, "warning"),
        info: (msg) => showToast(msg, "info")
    };

    return (
        <UIContext.Provider
            value={{
                // Sidebar
                sidebarOpen,
                sidebarCollapsed,
                setSidebarOpen,
                toggleSidebar,
                toggleSidebarCollapse,

                // Modals
                modals,
                modalData,
                openModal,
                closeModal,
                closeAllModals,

                // Toasts
                toasts,
                showToast,
                removeToast,
                toast,

                // Loading
                globalLoading,
                setGlobalLoading
            }}
        >
            {children}
        </UIContext.Provider>
    );
}

/**
 * Hook to use UI context
 */
export function useUI() {
    const context = useContext(UIContext);
    if (!context) {
        throw new Error("useUI must be used within a UIProvider");
    }
    return context;
}

export default UIContext;
