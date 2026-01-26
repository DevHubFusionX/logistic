"use client";

import { useState, useEffect, useCallback } from "react";
import { api } from "@/services/api";
import { AdminShipmentActionModal } from "@/components/dashboard/admin";

export default function AdminShipmentsPage() {
    const [filterStatus, setFilterStatus] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [shipments, setShipments] = useState([]);
    const [totalShipments, setTotalShipments] = useState(0);
    const [selectedShipment, setSelectedShipment] = useState(null);
    const [isActionModalOpen, setIsActionModalOpen] = useState(false);
    const [stats, setStats] = useState([
        { label: 'Total Shipments', value: '0', change: '0%', icon: '📦' },
        { label: 'In Transit', value: '0', change: '0%', icon: '🚛' },
        { label: 'Pending Approval', value: '0', change: '0%', icon: '⏳' },
        { label: 'Cancelled', value: '0', change: '0%', icon: '⚠️' }
    ]);

    const fetchStats = useCallback(async () => {
        try {
            const data = await api.get('/api/shipments/stats');
            setStats([
                { label: 'Total Shipments', value: data.total.toString(), change: '+0%', icon: '📦' },
                { label: 'In Transit', value: data.inTransit.toString(), change: '+0%', icon: '🚛' },
                { label: 'Pending Approval', value: data.pending.toString(), change: '+0%', icon: '⏳' },
                { label: 'Cancelled', value: data.cancelled.toString(), change: '+0%', icon: '⚠️' }
            ]);
        } catch (err) {
            console.error("Failed to fetch stats:", err);
        }
    }, []);

    const fetchShipments = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            let endpoint = `/api/shipments?page=${page}&limit=10`;
            if (filterStatus !== 'All') {
                const statusMap = {
                    'In Transit': 'in_transit',
                    'Pending': 'pending',
                    'Delivered': 'delivered',
                    'Exception': 'cancelled' // Mapping Exception to Cancelled for now based on backend stats
                };
                endpoint += `&status=${statusMap[filterStatus] || filterStatus.toLowerCase()}`;
            }
            if (searchQuery) {
                endpoint += `&search=${encodeURIComponent(searchQuery)}`;
            }

            const data = await api.get(endpoint);
            setShipments(data.shipments || []);
            setTotalShipments(data.total || 0);
        } catch (err) {
            setError(err.message || "Failed to fetch shipments");
            console.error("Fetch shipments error:", err);
        } finally {
            setLoading(false);
        }
    }, [page, filterStatus, searchQuery]);

    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    useEffect(() => {
        fetchShipments();
    }, [fetchShipments]);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'in_transit': return 'bg-[#b3a2f2]/10 text-[#b3a2f2] border border-[#b3a2f2]/20';
            case 'delivered': return 'bg-green-500/10 text-green-400 border border-green-500/20';
            case 'pending': return 'bg-gray-500/10 text-gray-400 border border-gray-500/20';
            case 'cancelled': return 'bg-red-500/10 text-red-400 border border-red-500/20';
            case 'exception': return 'bg-orange-500/10 text-orange-400 border border-orange-500/20';
            default: return 'bg-white/5 text-white border border-white/10';
        }
    };

    const formatStatus = (status) => {
        return status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Shipment Operations</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage and track fleet logistics in real-time</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-5 py-2.5 bg-[#141417] text-white border border-white/10 rounded-xl text-xs font-medium hover:bg-white/5 transition-all">
                        Import CSV
                    </button>
                    <button className="px-5 py-2.5 bg-[#b3a2f2] text-[#0a0a0c] rounded-xl text-xs font-bold hover:bg-[#9f8ce0] transition-all shadow-[0_0_20px_rgba(179,162,242,0.3)]">
                        + Create Shipment
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-[#141417] border border-white/5 rounded-[24px] p-5 flex items-center justify-between group hover:border-[#b3a2f2]/30 transition-all">
                        <div>
                            <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                        </div>
                        <div className="text-right">
                            <span className="text-xs font-medium text-[#b3a2f2] bg-[#b3a2f2]/10 px-2 py-1 rounded-lg">
                                {stat.change}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Data Table Section */}
            <div className="bg-[#141417] border border-white/5 rounded-[32px] overflow-hidden">
                {/* Toolbar */}
                <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar w-full sm:w-auto">
                        {['All', 'In Transit', 'Pending', 'Delivered', 'Exception'].map(status => (
                            <button
                                key={status}
                                onClick={() => {
                                    setFilterStatus(status);
                                    setPage(1);
                                }}
                                className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${filterStatus === status
                                    ? 'bg-[#b3a2f2] text-[#0a0a0c]'
                                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                    <div className="relative group w-full sm:w-auto">
                        <input
                            type="text"
                            placeholder="Search shipments..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setPage(1);
                            }}
                            className="bg-[#0a0a0c] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:border-[#b3a2f2]/50 focus:ring-1 focus:ring-[#b3a2f2]/50 outline-none w-full sm:w-64 transition-all"
                        />
                        <svg className="w-3.5 h-3.5 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-[#b3a2f2] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto min-h-[400px] relative">
                    {loading && (
                        <div className="absolute inset-0 bg-[#0a0a0c]/50 backdrop-blur-sm z-10 flex items-center justify-center">
                            <div className="w-8 h-8 border-2 border-[#b3a2f2] border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    )}

                    {error && (
                        <div className="p-12 text-center">
                            <p className="text-red-400 text-sm">{error}</p>
                            <button
                                onClick={fetchShipments}
                                className="mt-4 text-xs text-[#b3a2f2] hover:underline"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {!loading && !error && shipments.length === 0 && (
                        <div className="p-12 text-center">
                            <p className="text-gray-500 text-sm">No shipments found</p>
                        </div>
                    )}

                    {!error && shipments.length > 0 && (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/[0.02]">
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left first:pl-8">Shipment Details</th>
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Route</th>
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Status</th>
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Updated</th>
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right last:pr-8">Recipient</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {shipments.map((item, i) => (
                                    <tr
                                        key={i}
                                        onClick={() => {
                                            setSelectedShipment(item);
                                            setIsActionModalOpen(true);
                                        }}
                                        className="group hover:bg-white/[0.02] transition-colors cursor-pointer"
                                    >
                                        <td className="p-5 first:pl-8">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-lg">
                                                    📦
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-white">{item.description || 'Shipment'}</p>
                                                    <p className="text-[10px] text-[#b3a2f2] font-mono mt-0.5">{item.tracking_number}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-5">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-1.5 text-[11px] text-gray-300">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#b3a2f2] opacity-50"></span>
                                                    {item.origin}
                                                </div>
                                                <div className="w-0.5 h-2 bg-white/10 ml-[3px]"></div>
                                                <div className="flex items-center gap-1.5 text-[11px] text-white font-medium">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-[#b3a2f2]"></span>
                                                    {item.destination}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-5">
                                            <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(item.status)}`}>
                                                {formatStatus(item.status)}
                                            </span>
                                        </td>
                                        <td className="p-5">
                                            <div className="flex flex-col">
                                                <span className="text-xs font-medium text-white">{formatDate(item.updated_at)}</span>
                                                <span className="text-[10px] text-gray-500">Last activity</span>
                                            </div>
                                        </td>
                                        <td className="p-5 text-right last:pr-8">
                                            <div className="flex flex-col items-end">
                                                <span className="text-xs font-bold text-white">{item.receiver_name}</span>
                                                <span className="text-[10px] text-gray-500">{item.receiver_email}</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Footer / Pagination */}
                <div className="p-6 border-t border-white/5 flex items-center justify-between">
                    <p className="text-[10px] text-gray-500">
                        Showing <span className="text-white font-bold">{Math.min((page - 1) * 10 + 1, totalShipments)} - {Math.min(page * 10, totalShipments)}</span> of <span className="text-white font-bold">{totalShipments}</span> shipments
                    </p>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1 || loading}
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => setPage(p => p + 1)}
                            disabled={page * 10 >= totalShipments || loading}
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* Action Modal */}
            <AdminShipmentActionModal
                isOpen={isActionModalOpen}
                onClose={() => setIsActionModalOpen(false)}
                shipment={selectedShipment}
                onSuccess={() => {
                    fetchShipments();
                    fetchStats();
                }}
            />
        </div>
    );
}
