"use client";

import { useState, useCallback } from 'react';
import { trackingService } from '@/services';

/**
 * useTracking Hook
 * Custom hook for tracking shipments and getting real-time updates
 */
export function useTracking() {
    const [currentTracking, setCurrentTracking] = useState(null);
    const [timeline, setTimeline] = useState([]);
    const [location, setLocation] = useState(null);
    const [driver, setDriver] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /**
     * Track a shipment by tracking number
     */
    const track = useCallback(async (trackingNumber) => {
        setLoading(true);
        setError(null);
        try {
            const response = await trackingService.track(trackingNumber);
            setCurrentTracking(response);
            return { success: true, data: response };
        } catch (err) {
            const errorMessage = err.message || 'Failed to track shipment';
            setError(errorMessage);
            return { success: false, error: errorMessage };
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Fetch timeline for a shipment
     */
    const fetchTimeline = useCallback(async (shipmentId) => {
        try {
            const response = await trackingService.getTimeline(shipmentId);
            setTimeline(response || []);
            return { success: true, data: response };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, []);

    /**
     * Fetch live location
     */
    const fetchLocation = useCallback(async (shipmentId) => {
        try {
            const response = await trackingService.getLiveLocation(shipmentId);
            setLocation(response);
            return { success: true, data: response };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, []);

    /**
     * Fetch driver information
     */
    const fetchDriver = useCallback(async (shipmentId) => {
        try {
            const response = await trackingService.getDriver(shipmentId);
            setDriver(response);
            return { success: true, data: response };
        } catch (err) {
            return { success: false, error: err.message };
        }
    }, []);

    /**
     * Fetch all tracking data for a shipment
     */
    const fetchAllData = useCallback(async (shipmentId) => {
        setLoading(true);
        setError(null);
        try {
            const [trackingData, timelineData, locationData, driverData] = await Promise.allSettled([
                trackingService.track(shipmentId),
                trackingService.getTimeline(shipmentId),
                trackingService.getLiveLocation(shipmentId),
                trackingService.getDriver(shipmentId)
            ]);

            if (trackingData.status === 'fulfilled') setCurrentTracking(trackingData.value);
            if (timelineData.status === 'fulfilled') setTimeline(timelineData.value || []);
            if (locationData.status === 'fulfilled') setLocation(locationData.value);
            if (driverData.status === 'fulfilled') setDriver(driverData.value);

            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Clear all tracking data
     */
    const clear = useCallback(() => {
        setCurrentTracking(null);
        setTimeline([]);
        setLocation(null);
        setDriver(null);
        setError(null);
    }, []);

    return {
        currentTracking,
        timeline,
        location,
        driver,
        loading,
        error,
        track,
        fetchTimeline,
        fetchLocation,
        fetchDriver,
        fetchAllData,
        clear
    };
}

export default useTracking;
