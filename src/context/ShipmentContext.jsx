"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { shipmentService } from "@/services";

const ShipmentContext = createContext(null);

/**
 * Shipment Provider
 * Manages shipment state across the application
 */
export function ShipmentProvider({ children }) {
    const [shipments, setShipments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState("all");
    const [stats, setStats] = useState({
        total: 0,
        active: 0,
        delivered: 0,
        pending: 0
    });

    /**
     * Fetch all shipments
     */
    const fetchShipments = useCallback(async (params = {}) => {
        setLoading(true);
        setError(null);
        try {
            const response = await shipmentService.getAll(params);
            setShipments(response.shipments || response);
            return response;
        } catch (err) {
            setError(err.message);
            console.error("Failed to fetch shipments:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Fetch shipment statistics
     */
    const fetchStats = useCallback(async () => {
        try {
            const response = await shipmentService.getStats();
            setStats(response);
        } catch (err) {
            console.error("Failed to fetch stats:", err);
        }
    }, []);

    /**
     * Create a new shipment
     */
    const createShipment = useCallback(async (data) => {
        setLoading(true);
        try {
            const newShipment = await shipmentService.create(data);
            setShipments(prev => [newShipment, ...prev]);
            return { success: true, shipment: newShipment };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Update an existing shipment
     */
    const updateShipment = useCallback(async (id, data) => {
        try {
            const updated = await shipmentService.update(id, data);
            setShipments(prev =>
                prev.map(s => s.id === id ? updated : s)
            );
            return { success: true, shipment: updated };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, []);

    /**
     * Delete a shipment
     */
    const deleteShipment = useCallback(async (id) => {
        try {
            await shipmentService.delete(id);
            setShipments(prev => prev.filter(s => s.id !== id));
            return { success: true };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, []);

    /**
     * Cancel a shipment
     */
    const cancelShipment = useCallback(async (id, reason) => {
        try {
            const updated = await shipmentService.cancel(id, reason);
            setShipments(prev =>
                prev.map(s => s.id === id ? updated : s)
            );
            return { success: true };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, []);

    /**
     * Get filtered shipments based on current filter
     */
    const filteredShipments = shipments.filter(shipment => {
        if (filter === "all") return true;
        return shipment.status?.toLowerCase() === filter.toLowerCase();
    });

    /**
     * Get a single shipment by ID
     */
    const getShipmentById = useCallback((id) => {
        return shipments.find(s => s.id === id);
    }, [shipments]);

    return (
        <ShipmentContext.Provider
            value={{
                shipments,
                filteredShipments,
                loading,
                error,
                stats,
                filter,
                setFilter,
                fetchShipments,
                fetchStats,
                createShipment,
                updateShipment,
                deleteShipment,
                cancelShipment,
                getShipmentById
            }}
        >
            {children}
        </ShipmentContext.Provider>
    );
}

/**
 * Hook to use shipment context
 */
export function useShipments() {
    const context = useContext(ShipmentContext);
    if (!context) {
        throw new Error("useShipments must be used within a ShipmentProvider");
    }
    return context;
}

export default ShipmentContext;
