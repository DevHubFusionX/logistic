"use client";

import { useState, useEffect, useCallback } from "react";
import BookingModal from "@/components/dashboard/BookingModal/BookingModal";
import ShipmentDetailModal from "@/components/dashboard/ShipmentDetailModal/ShipmentDetailModal";
import ShipmentEditModal from "@/components/dashboard/ShipmentEditModal/ShipmentEditModal";
import CancellationModal from "@/components/dashboard/CancellationModal/CancellationModal";
import {
    Search,
    Plus,
    Filter,
    Truck,
    MapPin,
    Package,
    ArrowRight,
    MoreVertical,
    Clock,
    CheckCircle2,
    AlertCircle,
    FileText,
    Loader2,
    RefreshCw,
    CreditCard
} from "lucide-react";
import { shipmentService } from "@/services";

export default function UserShipmentsPage() {
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedShipment, setSelectedShipment] = useState(null);
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [isPaying, setIsPaying] = useState(false);

    // API state
    const [shipments, setShipments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0
    });

    // Fetch shipments from API
    const fetchShipments = useCallback(async () => {
        try {
            setIsLoading(true);
            setError(null);

            const params = {
                page: pagination.page,
                limit: pagination.limit
            };

            // Add status filter if not "all"
            if (filter !== "all") {
                params.status = filter;
            }

            // Add search if present
            if (searchQuery.trim()) {
                params.search = searchQuery.trim();
            }

            const response = await shipmentService.getAll(params);

            // Map backend data to frontend format
            const mappedShipments = (response.shipments || response.data || []).map(shp => ({
                id: shp.tracking_number || shp.id,
                dbId: shp.id,
                origin: shp.origin || 'N/A',
                destination: shp.destination || 'N/A',
                status: formatStatus(shp.status),
                rawStatus: shp.status,
                currentLoc: shp.current_location || shp.origin || 'Warehouse',
                date: shp.created_at ? new Date(shp.created_at).toLocaleDateString() : 'N/A',
                eta: shp.estimated_delivery ? new Date(shp.estimated_delivery).toLocaleDateString() : 'Est. 2-5 days',
                price: shp.shipping_fee ? `₦${parseFloat(shp.shipping_fee).toLocaleString()}` : '₦0.00',
                progress: calculateProgress(shp.status),
                type: shp.description || shp.service_type || 'Package',
                weight: shp.weight,
                dimensions: shp.dimensions,
                receiverName: shp.receiver_name,
                receiverEmail: shp.receiver_email,
                receiverPhone: shp.receiver_phone,
                serviceType: shp.service_type,
                paymentStatus: shp.payment_status || 'unpaid',
                ...shp // Keep all original fields
            }));

            setShipments(mappedShipments);
            setPagination(prev => ({
                ...prev,
                total: response.total || 0,
                totalPages: response.pagination?.totalPages || Math.ceil((response.total || 0) / prev.limit)
            }));
        } catch (err) {
            console.error("Failed to fetch shipments:", err);
            setError(err.message || "Failed to load shipments. Please try again.");
        } finally {
            setIsLoading(false);
        }
    }, [filter, searchQuery, pagination.page, pagination.limit]);

    // Format status for display
    const formatStatus = (status) => {
        if (!status) return 'Pending';
        const statusMap = {
            'pending': 'Pending',
            'picked_up': 'Picked Up',
            'in_transit': 'In Transit',
            'out_for_delivery': 'Out for Delivery',
            'delivered': 'Delivered',
            'cancelled': 'Cancelled'
        };
        return statusMap[status.toLowerCase()] || status;
    };

    // Calculate progress based on status
    const calculateProgress = (status) => {
        if (!status) return 10;
        const progressMap = {
            'pending': 10,
            'picked_up': 25,
            'in_transit': 50,
            'out_for_delivery': 80,
            'delivered': 100,
            'cancelled': 0
        };
        return progressMap[status.toLowerCase()] || 10;
    };

    // Fetch on mount and when filters change
    useEffect(() => {
        fetchShipments();
    }, [fetchShipments]);

    // Debounced search
    useEffect(() => {
        const timer = setTimeout(() => {
            if (pagination.page !== 1) {
                setPagination(prev => ({ ...prev, page: 1 }));
            }
        }, 300);
        return () => clearTimeout(timer);
    }, [searchQuery]);

    const handleOpenDetail = (shp) => {
        setSelectedShipment(shp);
        setIsDetailModalOpen(true);
    };

    const handleOpenEdit = (shp) => {
        setSelectedShipment(shp);
        setIsEditModalOpen(true);
    };

    const handleBookingSuccess = () => {
        setIsBookingModalOpen(false);
        fetchShipments(); // Refresh the list
    };

    const handleEditSuccess = () => {
        setIsEditModalOpen(false);
        fetchShipments(); // Refresh the list
    };

    const handleOpenCancel = (shp) => {
        setSelectedShipment(shp);
        setIsCancelModalOpen(true);
    };

    const handleCancelConfirm = async (id, reason) => {
        try {
            await shipmentService.cancel(id, reason);
            fetchShipments();
        } catch (error) {
            console.error("Cancellation failed:", error);
            throw error;
        }
    };

    const handlePayment = async (shipmentId) => {
        try {
            setIsPaying(true);
            const { url } = await shipmentService.createPaymentSession(shipmentId);
            if (url) {
                window.location.href = url; // Redirect to Stripe
            }
        } catch (error) {
            console.error("Payment initiation failed:", error);
            alert("Failed to initiate payment. Please try again.");
        } finally {
            setIsPaying(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'In Transit': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'Out for Delivery': return 'bg-purple-50 text-purple-600 border-purple-100';
            case 'Picked Up': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
            case 'Pending': return 'bg-orange-50 text-orange-600 border-orange-100';
            case 'Cancelled': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-slate-50 text-slate-500 border-slate-200';
        }
    };

    return (
        <div className="max-w-[1600px] mx-auto space-y-6 animate-in fade-in duration-500 pb-12 px-4 md:px-0">
            <BookingModal
                isOpen={isBookingModalOpen}
                onClose={() => setIsBookingModalOpen(false)}
                onSuccess={handleBookingSuccess}
            />
            <ShipmentDetailModal
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                shipment={selectedShipment}
            />
            <ShipmentEditModal
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                shipment={selectedShipment}
                onSuccess={handleEditSuccess}
            />
            <CancellationModal
                isOpen={isCancelModalOpen}
                onClose={() => setIsCancelModalOpen(false)}
                onConfirm={handleCancelConfirm}
                shipmentId={selectedShipment?.dbId}
            />

            {/* Header Section */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 py-2 border-b border-slate-100/50">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Shipments</h1>
                    <p className="text-sm text-slate-500 font-medium mt-1">
                        Track and manage your logistical flow
                        {!isLoading && ` • ${pagination.total} consignments`}
                    </p>
                </div>
                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
                    <div className="relative group w-full md:w-auto">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-[#b3a2f2] transition-colors" />
                        <input
                            type="text"
                            placeholder="Track ID, Destination..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-3 md:py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10 transition-all w-full md:w-64 shadow-sm"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => fetchShipments()}
                            className="p-3 md:p-2.5 text-slate-400 hover:text-[#b3a2f2] hover:bg-slate-50 rounded-xl transition-all border border-slate-200 bg-white"
                            title="Refresh"
                        >
                            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                        </button>
                        <button
                            onClick={() => setIsBookingModalOpen(true)}
                            className="flex-1 md:flex-none bg-[#b3a2f2] hover:bg-[#9a89e0] text-white text-sm font-bold px-6 py-3 md:py-2.5 rounded-xl shadow-lg shadow-[#b3a2f2]/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                        >
                            <Plus size={18} />
                            <span>New Booking</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Filter Tabs (Redesigned Light Theme) */}
            <div className="flex items-center gap-1.5 p-1 bg-white rounded-2xl border border-slate-100 w-fit shadow-sm overflow-x-auto no-scrollbar max-w-full">
                {['All', 'Pending', 'In Transit', 'Delivered', 'Cancelled'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => {
                            setFilter(tab.toLowerCase().replace(' ', '_'));
                            setPagination(prev => ({ ...prev, page: 1 }));
                        }}
                        className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${filter === tab.toLowerCase().replace(' ', '_')
                            ? 'bg-[#b3a2f2] text-white shadow-lg shadow-[#b3a2f2]/20'
                            : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Error State (Light Theme) */}
            {error && (
                <div className="bg-rose-50 border border-rose-100 rounded-[32px] p-8 flex flex-col items-center text-center gap-4 animate-in zoom-in-95 duration-500">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-rose-500 shadow-sm border border-rose-100">
                        <AlertCircle size={32} />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-lg font-bold text-slate-900">Connection Interrupted</h3>
                        <p className="text-sm font-medium text-slate-500 max-w-xs">{error}</p>
                    </div>
                    <button
                        onClick={() => fetchShipments()}
                        className="mt-2 px-8 py-3 bg-white border border-rose-200 text-rose-600 text-xs font-black uppercase tracking-widest rounded-xl hover:bg-rose-50 transition-all shadow-sm"
                    >
                        Retry Connection
                    </button>
                </div>
            )}

            {/* Loading State (Skeleton Redesign) */}
            {isLoading && (
                <div className="space-y-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white rounded-[32px] border border-slate-100 p-8 animate-pulse shadow-sm">
                            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-10">
                                <div className="flex items-center gap-6 min-w-[200px]">
                                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100" />
                                    <div className="space-y-3">
                                        <div className="h-4 w-32 bg-slate-100 rounded-lg" />
                                        <div className="h-3 w-20 bg-slate-50 rounded-lg" />
                                    </div>
                                </div>
                                <div className="flex-1 grid grid-cols-2 gap-8 w-full">
                                    <div className="space-y-3">
                                        <div className="h-3 w-16 bg-slate-100 rounded" />
                                        <div className="h-4 w-full bg-slate-50 rounded-lg" />
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-3 w-16 bg-slate-100 rounded" />
                                        <div className="h-4 w-full bg-slate-50 rounded-lg" />
                                    </div>
                                </div>
                                <div className="w-full lg:w-48 space-y-4">
                                    <div className="h-3 w-full bg-slate-100 rounded-lg" />
                                    <div className="h-2 w-full bg-slate-50 rounded-full" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Shipment List */}
            {!isLoading && !error && shipments.length > 0 && (
                <div className="space-y-6">
                    {shipments.map((shp) => (
                        <div
                            key={shp.id}
                            className="bg-white rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:translate-y-[-2px] transition-all duration-500 overflow-hidden group"
                        >
                            <div className="flex flex-col lg:flex-row items-stretch lg:items-center">
                                {/* Left Section: ID & Status */}
                                <div className="p-5 md:p-8 lg:p-10 lg:w-72 bg-slate-50/30 border-b lg:border-b-0 lg:border-r border-slate-50 flex flex-col justify-between">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#b3a2f2] shadow-sm border border-slate-100 group-hover:bg-[#b3a2f2] group-hover:text-white transition-all duration-300">
                                            <Package size={24} />
                                        </div>
                                        <div>
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Tracking Number</span>
                                            <h3 className="text-sm font-black text-slate-900 tracking-tighter uppercase">{shp.id}</h3>
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-0.5">Shipping Fee</span>
                                        <h3 className="text-xl font-black text-[#b3a2f2] tracking-tighter">{shp.price}</h3>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <div className="flex flex-wrap gap-2">
                                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm ${getStatusColor(shp.status)}`}>
                                                {shp.status}
                                            </span>
                                            {shp.paymentStatus === 'unpaid' && shp.rawStatus !== 'cancelled' && (
                                                <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border bg-amber-50 text-amber-600 border-amber-100 shadow-sm animate-pulse">
                                                    Unpaid
                                                </span>
                                            )}
                                            {shp.paymentStatus === 'paid' && (
                                                <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border bg-emerald-50 text-emerald-600 border-emerald-100 shadow-sm">
                                                    Paid
                                                </span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                                            <Clock size={12} />
                                            Updated: {shp.date}
                                        </div>
                                    </div>
                                </div>

                                {/* Center Section: Route & Details */}
                                <div className="flex-1 p-5 md:p-8 lg:p-10 flex flex-col justify-between">
                                    <div className="flex flex-col md:flex-row items-stretch gap-8 mb-8">
                                        <div className="flex-1 space-y-1 relative pl-6 border-l-2 border-slate-100 group-hover:border-[#b3a2f2]/20 transition-colors">
                                            <div className="absolute left-[-2px] top-0 w-1 h-3 bg-slate-300 rounded-full" />
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Origin</span>
                                            <p className="text-sm font-bold text-slate-700 leading-tight">{shp.origin}</p>
                                        </div>
                                        <div className="flex items-center justify-center pointer-events-none md:rotate-0 rotate-90 opacity-20 group-hover:opacity-100 group-hover:text-[#b3a2f2] transition-all">
                                            <ArrowRight size={20} />
                                        </div>
                                        <div className="flex-1 space-y-1 relative pl-6 border-l-2 border-[#b3a2f2]/10 group-hover:border-[#b3a2f2]/40 transition-colors">
                                            <div className="absolute left-[-2px] top-0 w-1 h-3 bg-[#b3a2f2] rounded-full" />
                                            <span className="text-[10px] font-black text-[#b3a2f2] uppercase tracking-widest block">Destination</span>
                                            <p className="text-sm font-bold text-slate-900 leading-tight">{shp.destination}</p>
                                        </div>
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="space-y-3">
                                        <div className="flex justify-between items-end">
                                            <div className="space-y-0.5">
                                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">Cargo Weight</span>
                                                <span className="text-xs font-bold text-slate-700">{shp.weight || '0'} KG</span>
                                            </div>
                                            <span className="text-[10px] font-black text-[#b3a2f2] uppercase tracking-widest">
                                                {shp.progress}% Done
                                            </span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden p-0.5 border border-slate-100">
                                            <div
                                                className="h-full bg-gradient-to-r from-[#b3a2f2] to-[#8a76e5] rounded-full shadow-lg shadow-[#b3a2f2]/20 transition-all duration-1000"
                                                style={{ width: `${shp.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Right Section: Actions */}
                                <div className="p-5 md:p-8 lg:p-10 lg:w-48 flex flex-col lg:justify-between gap-4 border-t lg:border-t-0 lg:border-l border-slate-100 bg-slate-50/10">
                                    <div className="hidden lg:flex flex-col gap-1 items-end text-right">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Est. Delivery</span>
                                        <span className="text-xs font-black text-slate-900">{shp.eta}</span>
                                    </div>
                                    <div className="flex flex-col lg:flex-col gap-2.5">
                                        {shp.paymentStatus === 'unpaid' && shp.rawStatus !== 'cancelled' ? (
                                            <button
                                                onClick={() => handlePayment(shp.dbId)}
                                                disabled={isPaying}
                                                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-black uppercase tracking-widest py-3 px-4 rounded-xl shadow-lg shadow-amber-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
                                            >
                                                <CreditCard size={14} />
                                                {isPaying ? "Wait..." : "Pay Now"}
                                            </button>
                                        ) : (
                                            <button
                                                onClick={() => handleOpenDetail(shp)}
                                                className="flex-1 bg-white hover:bg-slate-50 text-[#7c66dc] text-[10px] font-black uppercase tracking-widest py-3 px-4 rounded-xl border border-slate-200 shadow-sm transition-all active:scale-95"
                                            >
                                                Details
                                            </button>
                                        )}

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleOpenEdit(shp)}
                                                disabled={shp.rawStatus === 'delivered' || shp.rawStatus === 'cancelled' || shp.rawStatus === 'in_transit'}
                                                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 text-[10px] font-black uppercase tracking-widest py-3 px-2 rounded-xl transition-all active:scale-95 disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleOpenCancel(shp)}
                                                disabled={shp.rawStatus === 'delivered' || shp.rawStatus === 'cancelled' || shp.rawStatus === 'in_transit'}
                                                className="flex-1 bg-rose-50 hover:bg-rose-100 text-rose-500 text-[10px] font-black uppercase tracking-widest py-3 px-2 rounded-xl transition-all active:scale-95 disabled:opacity-30 disabled:grayscale disabled:cursor-not-allowed border border-rose-100/50"
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Pagination (Light Theme Refactor) */}
            {!isLoading && !error && pagination.totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-8">
                    <button
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                        disabled={pagination.page === 1}
                        className="p-3 text-slate-500 bg-white border border-slate-100 rounded-2xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 hover:text-[#7c66dc] transition-all shadow-sm group"
                    >
                        <ArrowRight size={20} className="rotate-180 group-active:-translate-x-1 transition-transform" />
                    </button>
                    <div className="flex items-center gap-2 px-6 py-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Page</span>
                        <span className="text-sm font-black text-slate-900">{pagination.page}</span>
                        <span className="text-xs font-black text-slate-400 uppercase tracking-widest">of</span>
                        <span className="text-sm font-black text-slate-900">{pagination.totalPages}</span>
                    </div>
                    <button
                        onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                        disabled={pagination.page === pagination.totalPages}
                        className="p-3 text-slate-500 bg-white border border-slate-100 rounded-2xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-50 hover:text-[#7c66dc] transition-all shadow-sm group"
                    >
                        <ArrowRight size={20} className="group-active:translate-x-1 transition-transform" />
                    </button>
                </div>
            )}

            {/* Empty State (Light Theme Redesign) */}
            {!isLoading && !error && shipments.length === 0 && (
                <div className="text-center py-24 bg-white rounded-[40px] border-2 border-dashed border-slate-100 shadow-inner group">
                    <div className="w-24 h-24 bg-slate-50 rounded-[32px] flex items-center justify-center text-slate-300 mx-auto mb-8 shadow-sm border border-slate-50 group-hover:scale-110 transition-transform duration-500">
                        <Package size={40} />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tighter mb-2">No shipments found</h3>
                    <p className="text-sm font-medium text-slate-500 mb-10 max-w-sm mx-auto">
                        {filter !== 'all'
                            ? `We couldn't find any ${filter.replace('_', ' ')} shipments matching your request.`
                            : 'You haven\'t created any shipments yet. Start your journey with us today.'
                        }
                    </p>
                    <button
                        onClick={() => setIsBookingModalOpen(true)}
                        className="inline-flex items-center gap-3 bg-[#b3a2f2] text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-[#9a89e0] hover:translate-y-[-2px] hover:shadow-xl shadow-lg shadow-[#b3a2f2]/20 transition-all active:scale-95"
                    >
                        <Plus size={20} />
                        New Booking
                    </button>
                    {filter !== 'all' && (
                        <button
                            onClick={() => setFilter('all')}
                            className="block mx-auto mt-6 text-xs font-bold text-slate-400 hover:text-[#b3a2f2] uppercase tracking-[0.2em] transition-colors"
                        >
                            Reset Filters
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
