"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { trackingService } from "@/services";

const TrackingContext = createContext(null);

/**
 * Tracking Provider
 * Manages tracking state and real-time updates
 */
export function TrackingProvider({ children }) {
    const [currentTracking, setCurrentTracking] = useState(null);
    const [timeline, setTimeline] = useState([]);
    const [location, setLocation] = useState(null);
    const [driver, setDriver] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [activeShipments, setActiveShipments] = useState([]);

    /**
     * Track a shipment by tracking number
     */
    const trackShipment = useCallback(async (trackingNumber) => {
        setLoading(true);
        setError(null);
        try {
            const response = await trackingService.track(trackingNumber);
            setCurrentTracking(response);
            return { success: true, data: response };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Fetch timeline for current shipment
     */
    const fetchTimeline = useCallback(async (shipmentId) => {
        try {
            const response = await trackingService.getTimeline(shipmentId);
            setTimeline(response || []);
            return response;
        } catch (err) {
            console.error("Failed to fetch timeline:", err);
            return [];
        }
    }, []);

    /**
     * Fetch live location
     */
    const fetchLocation = useCallback(async (shipmentId) => {
        try {
            const response = await trackingService.getLiveLocation(shipmentId);
            setLocation(response);
            return response;
        } catch (err) {
            console.error("Failed to fetch location:", err);
            return null;
        }
    }, []);

    /**
     * Fetch driver information
     */
    const fetchDriver = useCallback(async (shipmentId) => {
        try {
            const response = await trackingService.getDriver(shipmentId);
            setDriver(response);
            return response;
        } catch (err) {
            console.error("Failed to fetch driver:", err);
            return null;
        }
    }, []);

    /**
     * Fetch all tracking data for a shipment
     */
    const fetchAllTrackingData = useCallback(async (shipmentId) => {
        setLoading(true);
        try {
            const [trackingData, timelineData, locationData, driverData] = await Promise.all([
                trackingService.track(shipmentId),
                trackingService.getTimeline(shipmentId),
                trackingService.getLiveLocation(shipmentId),
                trackingService.getDriver(shipmentId)
            ]);

            setCurrentTracking(trackingData);
            setTimeline(timelineData || []);
            setLocation(locationData);
            setDriver(driverData);

            return { success: true };
        } catch (err) {
            setError(err.message);
            return { success: false, error: err.message };
        } finally {
            setLoading(false);
        }
    }, []);

    /**
     * Fetch active shipments being tracked
     */
    const fetchActiveShipments = useCallback(async () => {
        try {
            const response = await trackingService.getActiveShipments();
            setActiveShipments(response || []);
            return response;
        } catch (err) {
            console.error("Failed to fetch active shipments:", err);
            return [];
        }
    }, []);

    /**
     * Clear current tracking data
     */
    const clearTracking = useCallback(() => {
        setCurrentTracking(null);
        setTimeline([]);
        setLocation(null);
        setDriver(null);
        setError(null);
    }, []);

    return (
        <TrackingContext.Provider
            value={{
                currentTracking,
                timeline,
                location,
                driver,
                loading,
                error,
                activeShipments,
                trackShipment,
                fetchTimeline,
                fetchLocation,
                fetchDriver,
                fetchAllTrackingData,
                fetchActiveShipments,
                clearTracking
            }}
        >
            {children}
        </TrackingContext.Provider>
    );
}

/**
 * Hook to use tracking context
 */
export function useTracking() {
    const context = useContext(TrackingContext);
    if (!context) {
        throw new Error("useTracking must be used within a TrackingProvider");
    }
    return context;
}

export default TrackingContext;
