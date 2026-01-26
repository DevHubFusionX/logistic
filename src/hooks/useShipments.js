"use client";

import { useState, useEffect, useCallback } from 'react';
import { shipmentService } from '@/services';

/**
 * useShipments Hook
 * Custom hook for fetching and managing shipments data
 */
export function useShipments(options = {}) {
    const { autoFetch = true, initialParams = {} } = options;

    const [shipments, setShipments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState("all");

    /**
     * Fetch shipments from API
     */
    const fetchShipments = useCallback(async (params = {}) => {
        setLoading(true);
        setError(null);
        try {
            const response = await shipmentService.getAll({ ...initialParams, ...params });
            const data = response.shipments || response || [];
            setShipments(data);
            return { success: true, data };
        } catch (err) {
            const errorMessage = err.message || 'Failed to fetch shipments';
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, [initialParams]);

    /**
     * Refetch shipments
     */
    const refetch = useCallback(() => {
        return fetchShipments(initialParams);
    }, [fetchShipments, initialParams]);

    /**
     * Get single shipment by ID
     */
    const getById = useCallback(async (id) => {
        try {
            const response = await shipmentService.getById(id);
            return { success: true, data: response };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, []);

    /**
     * Create new shipment
     */
    const create = useCallback(async (data) => {
        setLoading(true);
        try {
            const newShipment = await shipmentService.create(data);
            setShipments(prev => [newShipment, ...prev]);
            return { success: true, data: newShipment };
        } catch (err) {
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Update shipment
     */
    const update = useCallback(async (id, data) => {
        try {
            const updated = await shipmentService.update(id, data);
            setShipments(prev => prev.map(s => s.id === id ? updated : s));
            return { success: true, data: updated };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, []);

    /**
     * Delete shipment
     */
    const remove = useCallback(async (id) => {
        try {
            await shipmentService.delete(id);
            setShipments(prev => prev.filter(s => s.id !== id));
            return { success: true };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, []);

    /**
     * Filter shipments by status
     */
    const filteredShipments = shipments.filter(shipment => {
        if (filter === "all") return true;
        return shipment.status?.toLowerCase() === filter.toLowerCase();
    });

    // Auto-fetch on mount if enabled
    useEffect(() => {
        if (autoFetch) {
            fetchShipments(initialParams);
        }
    }, [autoFetch]); // eslint-disable-line react-hooks/exhaustive-deps

    return {
        shipments,
        filteredShipments,
        loading,
        error,
        filter,
        setFilter,
        fetchShipments,
        refetch,
        getById,
        create,
        update,
        remove
    };
}

export default useShipments;
