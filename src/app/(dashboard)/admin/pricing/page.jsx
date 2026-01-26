"use client";

import { useState, useEffect } from "react";
import {
    Banknote,
    Save,
    Edit2,
    Trash2,
    AlertCircle,
    TrendingUp,
    Zap,
    Clock,
    Shield,
    RefreshCcw,
    DollarSign,
    X,
    Check,
    Plus
} from "lucide-react";
import { useUI } from "@/context/UIContext";
import { api } from "@/services/api";

export default function PricingPage() {
    const [pricingConfigs, setPricingConfigs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isEditing, setIsEditing] = useState(null);
    const [editForm, setEditForm] = useState({});
    const { toast } = useUI();

    useEffect(() => {
        fetchPricing();
    }, []);

    const fetchPricing = async () => {
        try {
            setLoading(true);
            const response = await api.get("/api/pricing");
            setPricingConfigs(Array.isArray(response) ? response : []);
        } catch (error) {
            console.error("Failed to fetch pricing configs:", error);
            toast.error("Failed to load pricing configurations");
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (config) => {
        setIsEditing(config.id);
        setEditForm({ ...config });
    };

    const handleSave = async (id) => {
        try {
            await api.put(`/api/pricing/${id}`, {
                base_price: parseFloat(editForm.base_price) || 0,
                price_per_kg: parseFloat(editForm.price_per_kg) || 0,
                price_per_km: parseFloat(editForm.price_per_km) || 0,
                is_active: !!editForm.is_active
            });

            toast.success("Pricing configuration updated successfully");
            setIsEditing(null);
            fetchPricing();
        } catch (error) {
            console.error("Failed to update pricing:", error);
            toast.error("Failed to update pricing");
        }
    };

    const serviceTypeIcons = {
        standard: <Clock className="w-5 h-5" />,
        express: <Zap className="w-5 h-5" />,
        priority: <Shield className="w-5 h-5" />,
        economy: <TrendingUp className="w-5 h-5" />
    };

    const getIconColor = (type) => {
        const colors = {
            standard: "text-blue-400",
            express: "text-orange-400",
            priority: "text-purple-400",
            economy: "text-emerald-400"
        };
        return colors[type] || "text-gray-400";
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="w-8 h-8 border-2 border-[#b3a2f2] border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Pricing Management</h1>
                    <p className="text-gray-500 text-sm mt-1">Configure shipping rates and service tiers</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => fetchPricing()} className="p-2.5 bg-[#141417] text-white border border-white/10 rounded-xl hover:bg-white/5 transition-all">
                        <RefreshCcw size={18} className={loading ? "animate-spin" : ""} />
                    </button>
                    <div className="px-5 py-2.5 bg-[#141417] border border-white/10 rounded-xl flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-[#b3a2f2]/10 flex items-center justify-center">
                            <DollarSign size={14} className="text-[#b3a2f2]" />
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Currency</p>
                            <p className="text-xs font-bold text-white">NGN (₦)</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {pricingConfigs.map((config) => (
                    <div key={config.id} className="bg-[#141417] border border-white/5 rounded-[24px] p-5 hover:border-[#b3a2f2]/30 transition-all group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${getIconColor(config.service_type)}`}>
                                {serviceTypeIcons[config.service_type]}
                            </div>
                            <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${config.is_active ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                                {config.is_active ? 'Active' : 'Inactive'}
                            </span>
                        </div>

                        <h3 className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold mb-1">{config.service_type}</h3>
                        <p className="text-2xl font-bold text-white group-hover:text-[#b3a2f2] transition-colors">
                            ₦{parseFloat(config.base_price).toLocaleString()}
                        </p>
                        <p className="text-[10px] text-gray-500 font-medium">Base Price</p>

                        <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm font-bold text-white">₦{config.price_per_kg}</p>
                                <p className="text-[9px] text-gray-500 uppercase tracking-wider">Per KG</p>
                            </div>
                            <div>
                                <p className="text-sm font-bold text-white">₦{config.price_per_km}</p>
                                <p className="text-[9px] text-gray-500 uppercase tracking-wider">Per KM</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pricing Management Table */}
            <div className="bg-[#141417] border border-white/5 rounded-[32px] overflow-hidden">
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <h2 className="text-lg font-bold text-white">Rate Configuration</h2>
                    <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#b3a2f2] rounded-full animate-pulse" />
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Live Rates</span>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/[0.02]">
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left first:pl-8">Service Type</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Base Price (₦)</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Price / KG</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Price / KM</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">Status</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right last:pr-8">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {pricingConfigs.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="p-20 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center">
                                                <AlertCircle size={32} className="text-gray-600" />
                                            </div>
                                            <div>
                                                <p className="text-gray-400 font-bold">No pricing tiers found</p>
                                                <p className="text-gray-600 text-[10px] mt-1 uppercase tracking-widest">Initial setup needed</p>
                                            </div>
                                            <button
                                                onClick={fetchPricing}
                                                className="mt-4 px-6 py-2 bg-[#b3a2f2] text-[#0a0a0c] rounded-xl text-xs font-bold hover:bg-[#9f8ce0] transition-all"
                                            >
                                                Initialize Default Rates
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                pricingConfigs.map((config) => (
                                    <tr key={config.id} className="group hover:bg-white/[0.02] transition-colors relative">
                                        <td className="p-5 first:pl-8">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${getIconColor(config.service_type)}`}>
                                                    {serviceTypeIcons[config.service_type]}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-white capitalize">{config.service_type}</span>
                                                    <span className={`text-[9px] font-bold uppercase tracking-tight ${config.is_active ? 'text-emerald-500' : 'text-red-500'}`}>
                                                        {config.is_active ? 'Online' : 'Offline'}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="p-5">
                                            {isEditing === config.id ? (
                                                <input
                                                    type="number"
                                                    className="w-24 bg-[#0a0a0c] border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-bold focus:border-[#b3a2f2] focus:ring-1 focus:ring-[#b3a2f2] outline-none transition-all"
                                                    value={editForm.base_price}
                                                    onChange={(e) => setEditForm({ ...editForm, base_price: e.target.value })}
                                                />
                                            ) : (
                                                <span className="font-bold text-gray-300">₦{parseFloat(config.base_price).toLocaleString()}</span>
                                            )}
                                        </td>

                                        <td className="p-5">
                                            {isEditing === config.id ? (
                                                <input
                                                    type="number"
                                                    className="w-24 bg-[#0a0a0c] border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-bold focus:border-[#b3a2f2] focus:ring-1 focus:ring-[#b3a2f2] outline-none transition-all"
                                                    value={editForm.price_per_kg}
                                                    onChange={(e) => setEditForm({ ...editForm, price_per_kg: e.target.value })}
                                                />
                                            ) : (
                                                <span className="font-bold text-gray-300">₦{config.price_per_kg}</span>
                                            )}
                                        </td>

                                        <td className="p-5">
                                            {isEditing === config.id ? (
                                                <input
                                                    type="number"
                                                    className="w-24 bg-[#0a0a0c] border border-white/10 rounded-lg px-3 py-2 text-sm text-white font-bold focus:border-[#b3a2f2] focus:ring-1 focus:ring-[#b3a2f2] outline-none transition-all"
                                                    value={editForm.price_per_km}
                                                    onChange={(e) => setEditForm({ ...editForm, price_per_km: e.target.value })}
                                                />
                                            ) : (
                                                <span className="font-bold text-gray-300">₦{config.price_per_km}</span>
                                            )}
                                        </td>

                                        <td className="p-5">
                                            {isEditing === config.id ? (
                                                <button
                                                    onClick={() => setEditForm({ ...editForm, is_active: !editForm.is_active })}
                                                    className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all border ${editForm.is_active ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}
                                                >
                                                    {editForm.is_active ? 'Active' : 'Disabled'}
                                                </button>
                                            ) : (
                                                <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${config.is_active ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-red-500/10 text-red-400 border-red-500/20'}`}>
                                                    {config.is_active ? 'Active' : 'Inactive'}
                                                </span>
                                            )}
                                        </td>

                                        <td className="p-5 text-right last:pr-8">
                                            {isEditing === config.id ? (
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        onClick={() => handleSave(config.id)}
                                                        className="p-2 bg-[#b3a2f2] text-[#0a0a0c] rounded-lg hover:bg-[#9f8ce0] transition-colors"
                                                    >
                                                        <Check size={16} strokeWidth={3} />
                                                    </button>
                                                    <button
                                                        onClick={() => setIsEditing(null)}
                                                        className="p-2 bg-white/5 text-gray-400 rounded-lg hover:bg-white/10 hover:text-white transition-colors"
                                                    >
                                                        <X size={16} strokeWidth={3} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <button
                                                    onClick={() => handleEdit(config)}
                                                    className="p-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                                                >
                                                    <Edit2 size={16} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Info Section */}
            <div className="bg-[#141417] border border-orange-500/20 rounded-[24px] p-6 flex items-start gap-4">
                <div className="w-10 h-10 bg-orange-500/10 rounded-xl flex items-center justify-center shrink-0">
                    <AlertCircle className="text-orange-400 w-5 h-5" />
                </div>
                <div>
                    <h4 className="text-sm font-bold text-orange-400 uppercase tracking-wide">System Notice</h4>
                    <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                        Updates to pricing configurations take effect immediately for all new shipments.
                        Calculated price = <span className="text-white font-bold">Base Price</span> + (<span className="text-white font-bold">Weight</span> × <span className="text-white font-bold">Price/KG</span>) + (<span className="text-white font-bold">Distance</span> × <span className="text-white font-bold">Price/KM</span>).
                        Existing shipments will retain their quoted price at the time of creation.
                    </p>
                </div>
            </div>
        </div>
    );
}
