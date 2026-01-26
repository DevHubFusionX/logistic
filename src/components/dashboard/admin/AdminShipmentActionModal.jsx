"use client";

import { useState, useEffect } from "react";
import { X, Truck, User, CheckCircle, AlertTriangle, Loader2 } from "lucide-react";
import { driversService, shipmentService } from "@/services";
import { SHIPMENT_STATUS } from "@/constants";

export default function AdminShipmentActionModal({ isOpen, onClose, shipment, onSuccess }) {
    const [loading, setLoading] = useState(false);
    const [drivers, setDrivers] = useState([]);
    const [driversLoading, setDriversLoading] = useState(false);
    const [formData, setFormData] = useState({
        driverId: "",
        status: ""
    });

    useEffect(() => {
        if (isOpen && shipment) {
            setFormData({
                driverId: shipment.driver_id || "",
                status: shipment.status || ""
            });
            fetchDrivers();
        }
    }, [isOpen, shipment]);

    const fetchDrivers = async () => {
        setDriversLoading(true);
        try {
            const data = await driversService.getAll({ status: 'active', limit: 100 });
            setDrivers(data.drivers || []);
        } catch (err) {
            console.error("Failed to fetch drivers:", err);
        } finally {
            setDriversLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await shipmentService.update(shipment.id, {
                driverId: formData.driverId || null,
                status: formData.status
            });
            onSuccess();
            onClose();
        } catch (err) {
            console.error("Failed to update shipment:", err);
            alert("Failed to update shipment: " + err.message);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen || !shipment) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />

            <form onSubmit={handleSubmit} className="relative bg-[#0a0a0c] w-full max-w-lg rounded-[32px] border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Header */}
                <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between bg-white/[0.02]">
                    <div>
                        <h2 className="text-xl font-bold text-white tracking-tight">Manage Shipment</h2>
                        <p className="text-[10px] font-bold text-[#b3a2f2] uppercase tracking-[0.2em] mt-1">ID: {shipment.tracking_number}</p>
                    </div>
                    <button type="button" onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-gray-500 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-8 space-y-6">
                    {/* Shipment Brief */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                        <div>
                            <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Origin</p>
                            <p className="text-xs font-bold text-white mt-1 truncate">{shipment.origin}</p>
                        </div>
                        <div>
                            <p className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Destination</p>
                            <p className="text-xs font-bold text-white mt-1 truncate">{shipment.destination}</p>
                        </div>
                    </div>

                    {/* Driver Assignment */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                            <Truck size={12} className="text-[#b3a2f2]" />
                            Assign Driver
                        </label>
                        <select
                            value={formData.driverId}
                            onChange={(e) => setFormData({ ...formData, driverId: e.target.value })}
                            className="w-full bg-[#141417] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2]/50 outline-none transition-all appearance-none"
                            disabled={driversLoading}
                        >
                            <option value="">Unassigned</option>
                            {drivers.map(driver => (
                                <option key={driver.id} value={driver.id}>
                                    {driver.profile?.first_name} {driver.profile?.last_name} ({driver.vehicle?.model || 'No Vehicle'})
                                </option>
                            ))}
                        </select>
                        {driversLoading && <p className="text-[10px] text-gray-500 animate-pulse">Loading active drivers...</p>}
                    </div>

                    {/* Status Update */}
                    <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                            <CheckCircle size={12} className="text-emerald-400" />
                            Update Status
                        </label>
                        <select
                            value={formData.status}
                            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                            className="w-full bg-[#141417] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2]/50 outline-none transition-all appearance-none"
                        >
                            {Object.entries(SHIPMENT_STATUS).map(([key, value]) => (
                                <option key={value} value={value}>
                                    {value.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Disclaimer */}
                    <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex gap-3">
                        <AlertTriangle size={16} className="text-amber-500 shrink-0" />
                        <p className="text-[10px] text-amber-500/80 font-medium leading-relaxed uppercase tracking-wider">
                            Updating status and assigning drivers will notify the customer in real-time. Ensure driver is available.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-8 py-6 bg-white/[0.02] border-t border-white/5 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-6 py-2.5 rounded-xl text-[10px] font-bold text-gray-400 hover:text-white hover:bg-white/5 transition-all uppercase tracking-widest"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-8 py-2.5 bg-[#b3a2f2] text-[#0a0a0c] rounded-xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-[#b3a2f2]/10 hover:bg-[#9f8ce0] active:scale-95 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                        {loading ? <Loader2 size={14} className="animate-spin" /> : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
}
