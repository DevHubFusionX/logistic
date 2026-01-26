"use client";

import { useState, useEffect } from "react";
import {
    X,
    MapPin,
    Package,
    AlertTriangle,
    Save,
    Loader2,
    Truck,
    User,
    Phone,
    Mail,
    Scale,
    Ruler
} from "lucide-react";
import { shipmentService, pricingService } from "@/services";

export default function ShipmentEditModal({ isOpen, onClose, shipment, onSuccess }) {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);
    const [estimatedPrice, setEstimatedPrice] = useState(null);
    const [isPricingLoading, setIsPricingLoading] = useState(false);
    const [formData, setFormData] = useState({
        origin: '',
        destination: '',
        receiverName: '',
        receiverEmail: '',
        receiverPhone: '',
        weight: '',
        dimensions: '',
        serviceType: 'standard',
        description: '',
        specialInstructions: ''
    });

    useEffect(() => {
        if (shipment && isOpen) {
            setFormData({
                origin: shipment.origin || '',
                destination: shipment.destination || '',
                receiverName: shipment.receiver_name || shipment.receiverName || '',
                receiverEmail: shipment.receiver_email || shipment.receiverEmail || '',
                receiverPhone: shipment.receiver_phone || shipment.receiverPhone || '',
                weight: shipment.weight || '',
                dimensions: shipment.dimensions || '',
                serviceType: shipment.service_type || shipment.serviceType || 'standard',
                description: shipment.description || '',
                specialInstructions: shipment.special_instructions || shipment.specialInstructions || ''
            });
            setError(null);
        }
    }, [shipment, isOpen]);

    // Fetch price from backend when service type or weight changes
    useEffect(() => {
        const fetchPrice = async () => {
            if (!formData.serviceType || !formData.weight || parseFloat(formData.weight) <= 0) {
                return;
            }

            setIsPricingLoading(true);
            try {
                const result = await pricingService.calculate({
                    serviceType: formData.serviceType,
                    weight: parseFloat(formData.weight),
                    distance: 0
                });
                setEstimatedPrice(result.estimatedPrice);
            } catch (err) {
                console.error('Failed to fetch pricing:', err);
                // Fallback to local calculation if API fails
                const fallbackPrices = { standard: 1000, express: 2500, priority: 1800 };
                const base = fallbackPrices[formData.serviceType] || 1000;
                const weight = parseFloat(formData.weight) || 0;
                setEstimatedPrice(base + (weight * 50));
            } finally {
                setIsPricingLoading(false);
            }
        };

        // Debounce the API call
        const timeoutId = setTimeout(fetchPrice, 300);
        return () => clearTimeout(timeoutId);
    }, [formData.serviceType, formData.weight]);

    // Get display price
    const getDisplayPrice = () => {
        if (isPricingLoading) return '...';
        if (estimatedPrice !== null) {
            return estimatedPrice.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        }
        return '0.00';
    };

    if (!isOpen || !shipment) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            await shipmentService.update(shipment.dbId || shipment.id, formData);
            if (onSuccess) {
                onSuccess();
            } else {
                onClose();
            }
        } catch (err) {
            console.error("Failed to update shipment:", err);
            setError(err.message || "Failed to update shipment. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    const inputClass = "w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-800 focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10 outline-none transition-all placeholder:text-slate-400";
    const labelClass = "block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2";

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />

            <form onSubmit={handleSubmit} className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh] border border-slate-100">

                {/* Header */}
                <div className="px-8 py-6 border-b border-slate-50 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-black text-slate-900 tracking-tighter">Edit Shipment</h2>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] font-black text-[#b3a2f2] uppercase tracking-[0.2em]">ID: {shipment.id}</span>
                            <span className="w-1 h-1 bg-slate-300 rounded-full" />
                            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em]">{shipment.status}</span>
                        </div>
                    </div>
                    <button type="button" onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full text-slate-400 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">

                    {error && (
                        <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 text-rose-600 text-xs font-bold animate-in slide-in-from-top-2">
                            Error: {error}
                        </div>
                    )}

                    {/* Route Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm">
                                <MapPin size={18} />
                            </div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Route Details</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <label className={labelClass}>Pickup Address (Origin)</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                    <input
                                        className={inputClass + " pl-11"}
                                        placeholder="Origin"
                                        value={formData.origin}
                                        onChange={e => setFormData({ ...formData, origin: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className={labelClass}>Delivery Address (Destination)</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-[#b3a2f2] w-4 h-4" />
                                    <input
                                        className={inputClass + " pl-11"}
                                        placeholder="Destination"
                                        value={formData.destination}
                                        onChange={e => setFormData({ ...formData, destination: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Receiver Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm">
                                <User size={18} />
                            </div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Receiver Details</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="md:col-span-1 space-y-1">
                                <label className={labelClass}>Name</label>
                                <input className={inputClass} placeholder="Full Name" value={formData.receiverName} onChange={e => setFormData({ ...formData, receiverName: e.target.value })} />
                            </div>
                            <div className="md:col-span-1 space-y-1">
                                <label className={labelClass}>Phone</label>
                                <input className={inputClass} placeholder="Phone Number" value={formData.receiverPhone} onChange={e => setFormData({ ...formData, receiverPhone: e.target.value })} />
                            </div>
                            <div className="md:col-span-1 space-y-1">
                                <label className={labelClass}>Email</label>
                                <input className={inputClass} placeholder="Email Address" value={formData.receiverEmail} onChange={e => setFormData({ ...formData, receiverEmail: e.target.value })} />
                            </div>
                        </div>
                    </div>

                    {/* Package Section */}
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 shadow-sm">
                                <Package size={18} />
                            </div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Package & Service</h3>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-1">
                                <label className={labelClass}>Weight (KG)</label>
                                <div className="relative">
                                    <Scale className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                    <input
                                        type="number"
                                        className={inputClass + " pl-11"}
                                        placeholder="0.00"
                                        value={formData.weight}
                                        onChange={e => setFormData({ ...formData, weight: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className={labelClass}>Dimensions</label>
                                <div className="relative">
                                    <Ruler className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-4 h-4" />
                                    <input
                                        className={inputClass + " pl-11"}
                                        placeholder="LxWxH cm"
                                        value={formData.dimensions}
                                        onChange={e => setFormData({ ...formData, dimensions: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className={labelClass}>Service Level</label>
                                <select
                                    className={inputClass}
                                    value={formData.serviceType}
                                    onChange={e => setFormData({ ...formData, serviceType: e.target.value })}
                                >
                                    <option value="standard">Standard (3-5 Days)</option>
                                    <option value="express">Express (1-2 Days)</option>
                                    <option value="priority">Priority (Next Day)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Warning */}
                    <div className="bg-amber-50 rounded-2xl p-5 border border-amber-100 flex gap-4">
                        <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
                        <p className="text-[11px] font-bold text-amber-800 leading-relaxed uppercase tracking-wider">
                            Modifying an active order may reset the estimated delivery time. Only available for Pending shipments.
                        </p>
                    </div>

                </div>

                {/* Footer */}
                <div className="px-8 py-6 border-t border-slate-50 bg-slate-50/50 flex justify-between items-center">
                    <div className="text-left">
                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Estimated Price</div>
                        <div className="text-xl font-black text-slate-900 tracking-tighter leading-none">₦{getDisplayPrice()}</div>
                    </div>
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-white transition-all outline-none"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-3 bg-[#b3a2f2] hover:bg-[#9a89e0] text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#b3a2f2]/20 active:scale-95 transition-all disabled:opacity-50"
                        >
                            {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save size={16} />}
                            {isSubmitting ? 'Saving...' : 'Confirm Changes'}
                        </button>
                    </div>
                </div>
            </form>
        </div>
    );
}
