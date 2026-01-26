"use client";

import { useState, useEffect, useCallback } from "react";
import {
    Search,
    Plus,
    Truck,
    Package,
    Box,
    MapPin,
    Phone,
    MessageSquare,
    ChevronDown,
    Calendar,
    MoreVertical,
    Navigation,
    Clock,
    User,
    ArrowRight,
    Loader2,
    AlertCircle,
    RefreshCw,
    CheckCircle2
} from "lucide-react";
import Image from "next/image";
import { trackingService, shipmentService } from "@/services";

export default function TrackingPage() {
    // State for active shipments list
    const [activeShipments, setActiveShipments] = useState([]);
    const [isLoadingList, setIsLoadingList] = useState(true);
    const [listError, setListError] = useState(null);

    // State for selected/tracked shipment
    const [selectedShipment, setSelectedShipment] = useState(null);
    const [trackingData, setTrackingData] = useState(null);
    const [timeline, setTimeline] = useState([]);
    const [driverInfo, setDriverInfo] = useState(null);
    const [isLoadingDetails, setIsLoadingDetails] = useState(false);
    const [detailsError, setDetailsError] = useState(null);

    // Search state
    const [searchQuery, setSearchQuery] = useState("");
    const [isSearching, setIsSearching] = useState(false);

    // Fetch active shipments on mount
    const fetchActiveShipments = useCallback(async () => {
        try {
            setIsLoadingList(true);
            setListError(null);
            const data = await trackingService.getActiveShipments();
            setActiveShipments(data || []);

            // Auto-select first shipment if available
            if (data && data.length > 0 && !selectedShipment) {
                handleSelectShipment(data[0]);
            }
        } catch (err) {
            console.error("Failed to fetch active shipments:", err);
            setListError(err.message || "Failed to load shipments");
        } finally {
            setIsLoadingList(false);
        }
    }, []);

    useEffect(() => {
        fetchActiveShipments();
    }, [fetchActiveShipments]);

    // Handle shipment selection
    const handleSelectShipment = async (shipment) => {
        setSelectedShipment(shipment);
        setIsLoadingDetails(true);
        setDetailsError(null);

        try {
            // Fetch tracking details
            const trackingNumber = shipment.tracking_number || shipment.trackingNumber;
            if (trackingNumber) {
                const trackingResult = await trackingService.track(trackingNumber);
                setTrackingData(trackingResult);
                setTimeline(trackingResult.events || []);
            }

            // Fetch driver info
            try {
                const driver = await trackingService.getDriver(shipment.id);
                setDriverInfo(driver);
            } catch {
                setDriverInfo(null); // No driver assigned
            }
        } catch (err) {
            console.error("Failed to fetch tracking details:", err);
            setDetailsError(err.message || "Failed to load tracking details");
        } finally {
            setIsLoadingDetails(false);
        }
    };

    // Handle search
    const handleSearch = async () => {
        if (!searchQuery.trim()) return;

        setIsSearching(true);
        setDetailsError(null);

        try {
            const result = await trackingService.track(searchQuery.trim());
            setTrackingData(result);
            setTimeline(result.events || []);
            setSelectedShipment({
                id: result.id,
                tracking_number: result.trackingNumber,
                status: result.status,
                origin: result.origin,
                destination: result.destination
            });

            // Try to get driver info
            if (result.id) {
                try {
                    const driver = await trackingService.getDriver(result.id);
                    setDriverInfo(driver);
                } catch {
                    setDriverInfo(null);
                }
            }
        } catch (err) {
            setDetailsError(err.message || "No shipment found with this tracking number");
            setTrackingData(null);
        } finally {
            setIsSearching(false);
        }
    };

    // Format status for display
    const formatStatus = (status) => {
        if (!status) return 'Unknown';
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

    // Get status color
    const getStatusColor = (status) => {
        if (!status) return 'bg-slate-50 text-slate-500 border-slate-200';
        switch (status.toLowerCase()) {
            case 'delivered': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'in_transit': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'out_for_delivery': return 'bg-purple-50 text-purple-600 border-purple-100';
            case 'picked_up': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
            case 'pending': return 'bg-orange-50 text-orange-600 border-orange-100';
            case 'cancelled': return 'bg-red-50 text-red-600 border-red-100';
            default: return 'bg-slate-50 text-slate-500 border-slate-200';
        }
    };

    // Get timeline icon based on status
    const getTimelineIcon = (status, isFirst, isLast) => {
        if (isLast) return MapPin;
        if (isFirst) return Box;
        return Truck;
    };

    return (
        <div className="min-h-screen bg-white p-4 md:p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-700 relative pb-12">

            {/* Background Accent Gradient */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#b3a2f2]/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#b3a2f2]/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10 py-2 border-b border-slate-100/50">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
                        Tracking
                        <span className="text-[10px] font-black text-[#b3a2f2] bg-[#b3a2f2]/5 px-4 py-1.5 rounded-full border border-[#b3a2f2]/20 uppercase tracking-widest">
                            Live Updates
                        </span>
                    </h1>
                    <p className="text-sm text-slate-500 font-medium mt-1">Monitor your consignments in real-time</p>
                </div>
                <div className="flex items-center gap-4">
                    {/* Search by tracking number */}
                    <div className="relative group hidden sm:block">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-[#b3a2f2] transition-colors" />
                        <input
                            type="text"
                            placeholder="Track Number..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            className="bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium text-slate-700 outline-none focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10 transition-all w-64 shadow-sm"
                        />
                    </div>
                    <button
                        onClick={handleSearch}
                        disabled={isSearching || !searchQuery.trim()}
                        className="bg-[#b3a2f2] hover:bg-[#9a89e0] text-white px-6 py-2.5 rounded-xl text-sm font-black uppercase tracking-widest shadow-lg shadow-[#b3a2f2]/20 active:scale-95 transition-all flex items-center gap-2"
                    >
                        {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                        Track
                    </button>
                    <button
                        onClick={fetchActiveShipments}
                        className="p-2.5 text-slate-400 hover:text-[#b3a2f2] hover:bg-slate-50 rounded-xl transition-all border border-slate-200 bg-white shadow-sm"
                        title="Refresh List"
                    >
                        <RefreshCw className={`w-4 h-4 ${isLoadingList ? 'animate-spin' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-12 gap-4 relative z-10">

                {/* Active Shipments Sidebar (Left - 3 Cols) */}
                <div className="col-span-12 lg:col-span-3 bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 max-h-[calc(100vh-140px)] overflow-y-auto no-scrollbar flex flex-col">
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 px-2 shrink-0">Active Consignments</h3>

                    {isLoadingList && (
                        <div className="space-y-4 px-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-20 bg-slate-50 rounded-2xl animate-pulse border border-slate-100/50" />
                            ))}
                        </div>
                    )}

                    {listError && (
                        <div className="text-center py-8 bg-rose-50 rounded-[28px] border border-rose-100 animate-in zoom-in-95">
                            <AlertCircle size={24} className="mx-auto text-rose-500 mb-2" />
                            <p className="text-xs font-bold text-slate-600 px-4">{listError}</p>
                            <button onClick={fetchActiveShipments} className="mt-4 text-[10px] font-black text-rose-600 uppercase tracking-widest hover:underline">
                                Retry List
                            </button>
                        </div>
                    )}

                    {!isLoadingList && !listError && activeShipments.length === 0 && (
                        <div className="text-center py-12">
                            <Box className="w-12 h-12 text-slate-100 mx-auto mb-4" />
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No Active Cargo</p>
                        </div>
                    )}

                    <div className="space-y-3 flex-1">
                        {activeShipments.map((shipment) => (
                            <div
                                key={shipment.id}
                                onClick={() => handleSelectShipment(shipment)}
                                className={`p-5 rounded-2xl cursor-pointer transition-all duration-300 border ${selectedShipment?.id === shipment.id
                                    ? 'bg-[#b3a2f2] text-white shadow-lg shadow-[#b3a2f2]/20 border-transparent scale-[1.02]'
                                    : 'bg-white hover:bg-slate-50 border-slate-100 group shadow-sm'
                                    }`}
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${selectedShipment?.id === shipment.id ? 'text-white/80' : 'text-[#b3a2f2]'}`}>
                                        {shipment.tracking_number || shipment.id?.slice(0, 8)}
                                    </span>
                                    <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest border ${selectedShipment?.id === shipment.id
                                        ? 'bg-white/20 text-white border-white/20'
                                        : getStatusColor(shipment.status)
                                        }`}>
                                        {formatStatus(shipment.status)}
                                    </span>
                                </div>
                                <div className="space-y-1">
                                    <p className={`text-xs font-bold leading-tight ${selectedShipment?.id === shipment.id ? 'text-white' : 'text-slate-800'}`}>
                                        {shipment.destination}
                                    </p>
                                    <div className="flex items-center justify-between mt-1">
                                        <div className="flex items-center gap-1.5 opacity-60">
                                            <MapPin size={10} />
                                            <span className="text-[9px] font-bold uppercase">From {shipment.origin}</span>
                                        </div>
                                        {shipment.driver_id ? (
                                            <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md border ${selectedShipment?.id === shipment.id
                                                ? 'bg-emerald-400/20 text-white border-white/20'
                                                : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                                Driver Assigned
                                            </span>
                                        ) : (
                                            <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded-md border ${selectedShipment?.id === shipment.id
                                                ? 'bg-amber-400/20 text-white border-white/20'
                                                : 'bg-amber-50 text-amber-600 border-amber-100'}`}>
                                                Finding Driver
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Main Content (Center - 6 Cols) */}
                <div className="col-span-12 lg:col-span-6 space-y-6">
                    {/* Live Map Visualization */}
                    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 relative overflow-hidden group min-h-[400px] flex flex-col">
                        <div className="absolute top-[-10%] right-[-10%] p-10 opacity-[0.03] group-hover:opacity-[0.05] transition-all duration-700 pointer-events-none">
                            <Truck className="w-80 h-80 text-[#b3a2f2]" />
                        </div>

                        {isLoadingDetails && (
                            <div className="absolute inset-0 z-20 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                                <Loader2 className="w-10 h-10 text-[#b3a2f2] animate-spin" />
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Gathering Live Data...</p>
                            </div>
                        )}

                        {detailsError && !isLoadingDetails && (
                            <div className="flex flex-col items-center justify-center py-20 bg-rose-50/50 rounded-[28px] border border-dashed border-rose-200 h-full">
                                <AlertCircle className="w-16 h-16 text-rose-300 mb-4" />
                                <p className="text-sm font-bold text-rose-500 text-center px-8">{detailsError}</p>
                            </div>
                        )}

                        {!isLoadingDetails && !detailsError && !selectedShipment && (
                            <div className="flex flex-col items-center justify-center flex-1 bg-slate-50/30 rounded-[28px] border border-dashed border-slate-200">
                                <Box className="w-20 h-20 text-slate-200 mb-6" />
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Consignment to begin tracking</p>
                            </div>
                        )}

                        {!isLoadingDetails && !detailsError && selectedShipment && (
                            <div className="flex flex-col h-full relative z-10">
                                {/* Header Info */}
                                <div className="flex items-start justify-between mb-8">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-[#b3a2f2] animate-pulse" />
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tracking Number</p>
                                        </div>
                                        <h2 className="text-3xl font-black text-slate-900 tracking-tighter">
                                            #{trackingData?.trackingNumber || selectedShipment.tracking_number || selectedShipment.id?.slice(0, 8)}
                                        </h2>
                                    </div>
                                    <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border shadow-sm ${getStatusColor(trackingData?.status || selectedShipment.status)}`}>
                                        {formatStatus(trackingData?.status || selectedShipment.status)}
                                    </span>
                                </div>

                                {/* Map Area */}
                                <div className="flex-1 bg-slate-50/50 rounded-[28px] relative overflow-hidden border border-slate-100 group min-h-[250px] mb-6 shadow-inner">
                                    <div className="absolute inset-0 bg-white shadow-inner" style={{
                                        backgroundImage: 'radial-gradient(rgba(179,162,242,0.15) 1.5px, transparent 1.5px)',
                                        backgroundSize: '30px 30px'
                                    }}></div>
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center space-y-3">
                                            <div className="w-16 h-16 bg-white rounded-2xl shadow-xl border border-slate-50 flex items-center justify-center mx-auto group-hover:scale-110 group-hover:bg-[#b3a2f2] group-hover:text-white transition-all duration-500">
                                                <Navigation size={28} className="text-[#b3a2f2] group-hover:text-white" />
                                            </div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Locating Consignment...</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Key Metrics Grid */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-5 bg-slate-50/50 rounded-2xl border border-slate-100/80">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-2">Service Level</span>
                                        <p className="text-sm font-black text-slate-800 tracking-tight uppercase tracking-tighter">{trackingData?.serviceType || 'Standard'}</p>
                                    </div>
                                    <div className="p-5 bg-[#b3a2f2]/5 rounded-2xl border border-[#b3a2f2]/10">
                                        <span className="text-[9px] font-black text-[#b3a2f2] uppercase tracking-widest block mb-2">Arrival Estimate</span>
                                        <p className="text-sm font-black text-slate-900 tracking-tight">
                                            {trackingData?.estimatedDelivery
                                                ? new Date(trackingData.estimatedDelivery).toLocaleDateString()
                                                : selectedShipment.estimated_delivery
                                                    ? new Date(selectedShipment.estimated_delivery).toLocaleDateString()
                                                    : 'TBD'
                                            }
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Secondary Details (Origin/Dest) */}
                    {selectedShipment && (
                        <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block">Origin</span>
                                    <p className="text-sm font-bold text-slate-900 leading-tight">{trackingData?.origin || selectedShipment.origin || 'N/A'}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 pl-4 border-l border-slate-50">
                                <div className="w-10 h-10 rounded-2xl bg-[#b3a2f2]/10 flex items-center justify-center text-[#b3a2f2] border border-[#b3a2f2]/20">
                                    <Navigation size={18} />
                                </div>
                                <div>
                                    <span className="text-[9px] font-black text-[#b3a2f2] uppercase tracking-widest block">Destination</span>
                                    <p className="text-sm font-bold text-slate-900 leading-tight">{trackingData?.destination || selectedShipment.destination || 'N/A'}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Panel (Driver & Timeline - 3 Cols) */}
                <div className="col-span-12 lg:col-span-3 space-y-6">
                    {/* Driver Card */}
                    {selectedShipment && (
                        driverInfo ? (
                            <div className="bg-gradient-to-br from-[#b3a2f2] to-[#8a76e5] text-white rounded-[32px] p-6 shadow-xl shadow-[#b3a2f2]/20 relative overflow-hidden group">
                                <div className="relative z-10">
                                    <span className="text-[9px] font-black text-white/70 uppercase tracking-[0.2em] mb-4 block">Assigned Courier</span>
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white font-black text-lg border border-white/20 shadow-inner">
                                            {driverInfo.name?.[0] || 'D'}
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-black tracking-tighter leading-none">{driverInfo.name || 'Courier'}</h3>
                                            {driverInfo.vehicle && (
                                                <p className="text-[9px] font-bold text-white/80 uppercase tracking-widest mt-1">
                                                    {driverInfo.vehicle.plateNumber}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-2">
                                        <button className="bg-white/10 hover:bg-white/20 border border-white/20 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center gap-2">
                                            <MessageSquare size={14} /> Chat
                                        </button>
                                        {driverInfo.phone && (
                                            <a
                                                href={`tel:${driverInfo.phone}`}
                                                className="bg-white text-[#7c66dc] py-3 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-lg hover:shadow-xl hover:translate-y-[-1px] transition-all active:scale-95 flex items-center justify-center gap-2"
                                            >
                                                <Phone size={14} /> Call
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-slate-50/50 text-slate-500 rounded-[32px] p-6 border border-slate-100 flex flex-col justify-center text-center gap-4 relative overflow-hidden group/dispatch shadow-inner">
                                <div className="w-16 h-16 bg-white rounded-[24px] flex items-center justify-center mx-auto shadow-lg border border-slate-100 relative z-10 animate-bounce-slow">
                                    <Truck size={24} className="text-[#b3a2f2]" />
                                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#b3a2f2] rounded-full flex items-center justify-center border-4 border-white">
                                        <Search size={8} className="text-white animate-pulse" />
                                    </div>
                                </div>
                                <div className="space-y-1 relative z-10">
                                    <h3 className="text-sm font-black text-slate-900 uppercase tracking-tighter">Courier Dispatching</h3>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-4 leading-relaxed">Finding best match...</p>
                                </div>
                            </div>
                        )
                    )}

                    {/* Timeline (Vertical) */}
                    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 flex flex-col h-full max-h-[500px] overflow-y-auto no-scrollbar relative">
                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 px-1 flex items-center justify-between sticky top-0 bg-white z-10 py-2">
                            <span>Journey Events</span>
                            <Clock size={12} />
                        </h3>

                        {!isLoadingDetails && timeline.length === 0 && (
                            <div className="text-center py-12 bg-slate-50/30 rounded-[24px] border border-dashed border-slate-100 mt-2">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">No Events</p>
                            </div>
                        )}

                        {!isLoadingDetails && timeline.length > 0 && (
                            <div className="space-y-8 relative pl-3">
                                {/* Vertical Line */}
                                <div className="absolute left-[23px] top-3 bottom-3 w-0.5 bg-slate-100"></div>

                                {timeline.map((event, index) => {
                                    const isLatest = index === 0;
                                    const Icon = isLatest ? Truck : CheckCircle2;

                                    return (
                                        <div key={index} className={`relative flex gap-4 ${!isLatest ? 'opacity-60 grayscale-[0.5]' : ''}`}>
                                            <div className={`w-8 h-8 rounded-full border-4 border-white shadow-sm flex items-center justify-center shrink-0 z-10 ${isLatest ? 'bg-[#b3a2f2] shadow-[#b3a2f2]/30' : 'bg-slate-200'}`}>
                                                <Icon size={12} className="text-white" />
                                            </div>
                                            <div className="pt-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={`text-[9px] font-black uppercase tracking-wider ${isLatest ? 'text-[#b3a2f2]' : 'text-slate-500'}`}>
                                                        {event.status ? formatStatus(event.status) : 'Update'}
                                                    </span>
                                                    {isLatest && <span className="w-1.5 h-1.5 rounded-full bg-[#b3a2f2] animate-ping"></span>}
                                                </div>
                                                <p className="text-xs font-bold text-slate-800 leading-tight mb-1">{event.location || event.description}</p>
                                                <p className="text-[9px] font-medium text-slate-400">
                                                    {event.created_at ? new Date(event.created_at).toLocaleDateString() : ''} • {event.created_at ? new Date(event.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
