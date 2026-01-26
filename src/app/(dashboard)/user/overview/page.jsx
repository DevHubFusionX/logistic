"use client";

import { useEffect, useState } from "react";
import BookingModal from "@/components/dashboard/BookingModal/BookingModal";
import { useAuth } from "@/context/AuthContext";
import { shipmentService, driversService } from "@/services";
import {
    Package,
    Activity,
    CheckCircle,
    DollarSign,
    ChevronRight,
    Truck,
    Bike,
    Car,
    MoreHorizontal,
    Search,
    Plus,
    Calendar,
    MapPin,
    User,
    Loader2
} from "lucide-react";

export default function UserOverviewPage() {
    const { user } = useAuth();
    const [selectedTruck, setSelectedTruck] = useState("Truck-77-AD");
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [activeShipment, setActiveShipment] = useState(null);
    const [recentShipments, setRecentShipments] = useState([]);
    const [availableVehicles, setAvailableVehicles] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            if (!user?.id) return;

            try {
                setLoading(true);
                const [shipmentsData, vehicleData, analytics] = await Promise.all([
                    // Fetch recent shipments to find the most relevant "active" one
                    shipmentService.getHistory(user.id, { limit: 5 }),
                    driversService.getAvailableVehicles(),
                    shipmentService.getUserStats(user.id)
                ]);

                // Prioritize 'in_transit' or 'processing', fallback to 'pending'
                const allShipments = shipmentsData.shipments || [];
                const mostActive = allShipments.find(s => s.status === 'in_transit') ||
                    allShipments.find(s => s.status === 'processing') ||
                    allShipments.find(s => s.status === 'pending') ||
                    allShipments[0] || null;

                setActiveShipment(mostActive);
                setRecentShipments(allShipments);
                setAvailableVehicles(vehicleData || []);
                setStats(analytics);
            } catch (err) {
                console.error("Failed to fetch user overview data:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user?.id]);

    const kpiCards = [
        {
            label: 'Total Shipments',
            value: stats?.total || '0',
            trend: '+12.5%',
            isSpecial: true,
            icon: <Package size={22} />
        },
        {
            label: 'Active Tracks',
            value: stats?.active || '0',
            trend: 'Live',
            isSpecial: false,
            icon: <Activity size={22} />
        },
        {
            label: 'Delivered',
            value: stats?.delivered || '0',
            trend: '+8.2%',
            isSpecial: false,
            icon: <CheckCircle size={22} />
        },
        {
            label: 'Pending',
            value: stats?.pending || '0',
            trend: '4 Need Action',
            isSpecial: false,
            icon: <Package size={22} />
        }
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-[#b3a2f2]" />
            </div>
        );
    }

    return (
        <div className="max-w-[1600px] mx-auto space-y-8 pb-10 animate-in fade-in duration-700">
            <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-2">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Overview</h1>
                    <p className="text-sm text-slate-500 font-medium mt-1">Hello, {user?.firstName || 'User'}! Welcome back to your logistical hub.</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative group hidden sm:block">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-[#b3a2f2] transition-colors" />
                        <input
                            type="text"
                            placeholder="Track shipment..."
                            className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 outline-none focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10 transition-all w-64 shadow-sm"
                        />
                    </div>
                    <button
                        onClick={() => setIsBookingModalOpen(true)}
                        className="bg-[#b3a2f2] hover:bg-[#9a89e0] text-white text-sm font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-[#b3a2f2]/20 active:scale-95 transition-all flex items-center gap-2"
                    >
                        <Plus size={18} />
                        New Booking
                    </button>
                </div>
            </div>

            {/* KPI Grid (Redesigned Light Theme) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiCards.map((kpi, i) => (
                    <div
                        key={i}
                        className={`relative overflow-hidden rounded-[32px] p-6 h-44 flex flex-col justify-between transition-all hover:translate-y-[-4px] hover:shadow-xl group border ${kpi.isSpecial
                            ? 'bg-gradient-to-br from-[#b3a2f2] to-[#8a76e5] text-white border-transparent'
                            : 'bg-white text-slate-800 border-slate-100 shadow-sm'
                            }`}
                    >
                        {/* Dotted Pattern Background */}
                        {!kpi.isSpecial && (
                            <div className="absolute top-4 right-4 grid grid-cols-6 gap-1.5 opacity-[0.03] pointer-events-none group-hover:opacity-[0.05] transition-opacity">
                                {Array.from({ length: 24 }).map((_, idx) => (
                                    <div key={idx} className="w-1 h-1 bg-slate-900 rounded-full"></div>
                                ))}
                            </div>
                        )}

                        <div className="flex justify-between items-start z-10 w-full">
                            <div className={`w-12 h-12 rounded-[18px] flex items-center justify-center border transition-all duration-500 ${kpi.isSpecial
                                ? 'bg-white/10 border-white/20'
                                : 'bg-slate-50 border-slate-100 shadow-sm'
                                }`}>
                                <span className={`${kpi.isSpecial ? 'text-white' : 'text-[#b3a2f2]'}`}>{kpi.icon}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-end z-10 w-full mt-auto">
                            {/* Sparkline Visualization */}
                            <div className="relative w-28 h-10 -ml-1">
                                <svg viewBox="0 0 120 40" className="w-full h-full" fill="none">
                                    <path
                                        d="M0,30 C20,30 40,10 60,25 T120,5"
                                        stroke={kpi.isSpecial ? 'rgba(255,255,255,0.3)' : 'rgba(179,162,242,0.2)'}
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M0,30 C20,30 40,10 60,25 T120,5"
                                        stroke={kpi.isSpecial ? 'white' : '#b3a2f2'}
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeDasharray="200"
                                        strokeDashoffset="200"
                                        className="animate-[dash_2s_ease-in-out_forwards]"
                                    />
                                </svg>
                            </div>

                            <div className="flex flex-col items-end text-right">
                                <span className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${kpi.isSpecial ? 'text-white/80' : 'text-slate-400'}`}>
                                    {kpi.label}
                                </span>
                                <span className="text-3xl font-black tracking-tighter leading-none">
                                    {kpi.value}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-12 gap-8">
                {/* Main Content Column */}
                <div className="col-span-12 lg:col-span-8 space-y-8">
                    {/* Active Shipment Detail (Light Theme Redesign) */}
                    <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-all duration-500">
                        <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
                            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Active Shipment</h3>
                            {activeShipment && (
                                <button className="text-xs font-bold text-[#b3a2f2] hover:text-[#7c66dc] transition-colors flex items-center gap-1">
                                    Track Live Details <ChevronRight size={14} />
                                </button>
                            )}
                        </div>
                        <div className="p-8">
                            {activeShipment ? (
                                <div className="flex flex-col md:flex-row gap-10">
                                    <div className="flex-1 space-y-8">
                                        <div className="flex items-center gap-5">
                                            <div className="w-14 h-14 rounded-2xl bg-[#b3a2f2]/10 flex items-center justify-center text-[#7c66dc] font-black text-xl shadow-inner">
                                                {activeShipment.driver?.profile?.first_name?.[0]}{activeShipment.driver?.profile?.last_name?.[0] || 'D'}
                                            </div>
                                            <div>
                                                <h4 className="text-base font-bold text-slate-900 truncate max-w-[200px]">
                                                    {activeShipment.driver?.profile ? `${activeShipment.driver.profile.first_name} ${activeShipment.driver.profile.last_name}` : 'Courier Dispatching'}
                                                </h4>
                                                <div className="flex items-center gap-3 mt-0.5">
                                                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">#{activeShipment.tracking_number}</p>
                                                    {activeShipment.driver?.profile?.phone && (
                                                        <a
                                                            href={`tel:${activeShipment.driver.profile.phone}`}
                                                            className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-tighter hover:bg-emerald-100 transition-all"
                                                        >
                                                            <Phone size={10} />
                                                            Contact Driver
                                                        </a>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="ml-auto">
                                                <span className="bg-emerald-50 text-emerald-600 text-[10px] font-bold px-4 py-1.5 rounded-full border border-emerald-100 uppercase tracking-wider shadow-sm">
                                                    {activeShipment.status.replace('_', ' ')}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                                            <div className="space-y-1 relative pl-5 border-l-2 border-slate-200">
                                                <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-slate-400" />
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Origin</div>
                                                <p className="text-sm font-bold text-slate-700">{activeShipment.origin}</p>
                                                <p className="text-[10px] font-medium text-slate-400">{new Date(activeShipment.created_at).toLocaleDateString()}</p>
                                            </div>
                                            <div className="space-y-1 relative pl-5 border-l-2 border-[#b3a2f2]/30">
                                                <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-[#b3a2f2]" />
                                                <div className="text-[10px] font-bold text-[#b3a2f2] uppercase tracking-widest">Destination</div>
                                                <p className="text-sm font-bold text-slate-700">{activeShipment.destination}</p>
                                                <p className="text-[10px] font-medium text-slate-400">Est: {new Date(activeShipment.estimated_delivery).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="w-px bg-slate-100 hidden md:block" />

                                    <div className="flex-1 flex flex-col justify-center space-y-8">
                                        <div className="flex justify-between items-center">
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Service Type</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <Truck className="w-4 h-4 text-[#b3a2f2]" />
                                                    <span className="text-sm font-bold text-slate-900 capitalize">{activeShipment.service_type}</span>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Value</p>
                                                <p className="text-xl font-black text-slate-900 mt-1">₦{activeShipment.declared_value?.toLocaleString()}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex justify-between text-[11px] font-bold uppercase tracking-widest">
                                                <span className="text-slate-400">Route Progress</span>
                                                <span className="text-[#b3a2f2]">
                                                    {activeShipment.status === 'delivered' ? '100% Completed' :
                                                        activeShipment.status === 'in_transit' ? '65% Completed' :
                                                            activeShipment.status === 'processing' ? '30% Completed' : '10% Completed'}
                                                </span>
                                            </div>
                                            <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
                                                <div
                                                    className="h-full bg-gradient-to-r from-[#b3a2f2] to-[#8a76e5] rounded-full shadow-[0_0_10px_rgba(179,162,242,0.3)] transition-all duration-1000"
                                                    style={{
                                                        width: activeShipment.status === 'delivered' ? '100%' :
                                                            activeShipment.status === 'in_transit' ? '65%' :
                                                                activeShipment.status === 'processing' ? '30%' : '10%'
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-dashed border-slate-200">
                                        <Package className="w-8 h-8 text-slate-300" />
                                    </div>
                                    <p className="text-slate-500 font-bold tracking-tight text-lg">No active shipments found</p>
                                    <p className="text-slate-400 text-sm mt-1 mb-6">Create a booking to start tracking in real-time.</p>
                                    <button
                                        onClick={() => setIsBookingModalOpen(true)}
                                        className="text-[#b3a2f2] text-sm font-black uppercase tracking-widest hover:text-[#7c66dc] transition-colors"
                                    >
                                        + Create New Shipment
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent Shipments Section */}
                    {stats?.total > 0 && (
                        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
                            <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                                <h3 className="text-lg font-bold text-slate-900 tracking-tight">Recent Shipments</h3>
                                <a href="/user/history" className="text-xs font-bold text-slate-400 hover:text-[#b3a2f2] transition-colors uppercase tracking-widest">
                                    View All History
                                </a>
                            </div>
                            <div className="p-0">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left">
                                        <thead>
                                            <tr className="bg-slate-50/50">
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Tracking ID</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Destination</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                                                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Fee</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {recentShipments.map((shipment) => (
                                                <tr key={shipment.id} className="hover:bg-slate-50/50 transition-colors">
                                                    <td className="px-6 py-4">
                                                        <span className="text-xs font-bold text-slate-900 group-hover:text-[#b3a2f2]">#{shipment.tracking_number}</span>
                                                        <div className="text-[10px] text-slate-400 font-medium">{new Date(shipment.created_at).toLocaleDateString()}</div>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className="text-xs font-bold text-slate-700">{shipment.destination}</span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={`text-[9px] font-black px-2.5 py-1 rounded-full border uppercase tracking-wider ${shipment.status === 'delivered' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                            shipment.status === 'cancelled' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                                                                'bg-amber-50 text-amber-600 border-amber-100'
                                                            }`}>
                                                            {shipment.status.replace('_', ' ')}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <span className="text-xs font-black text-slate-900">₦{shipment.shipping_fee?.toLocaleString()}</span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Available Fleet Grid */}
                    <div className="space-y-5">
                        <div className="flex justify-between items-center px-1">
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Available Courier Fleet</h3>
                            <button className="text-[10px] font-bold text-slate-400 hover:text-[#b3a2f2] transition-colors uppercase tracking-widest">Browse All</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {(availableVehicles.length > 0 ? availableVehicles.slice(0, 3) : [
                                { id: 'bike', make: 'Economy', model: 'Bike', type: 'motorcycle', capacity_kg: 20 },
                                { id: 'van', make: 'Express', model: 'Van', type: 'car', capacity_kg: 500 },
                                { id: 'truck', make: 'Heavy', model: 'Truck', type: 'truck', capacity_kg: 5000 },
                            ]).map((v) => (
                                <div
                                    key={v.id}
                                    onClick={() => setIsBookingModalOpen(true)}
                                    className="bg-white p-6 rounded-[28px] border border-slate-100 shadow-sm hover:border-[#b3a2f2] hover:shadow-lg cursor-pointer transition-all duration-300 group"
                                >
                                    <div className="flex items-start justify-between mb-5">
                                        <div className="p-3 bg-slate-50 rounded-2xl text-slate-400 group-hover:bg-[#b3a2f2] group-hover:text-white transition-all duration-300 shadow-sm">
                                            {v.type === 'truck' ? <Truck size={20} /> : (v.type === 'motorcycle' ? <Bike size={20} /> : <Car size={20} />)}
                                        </div>
                                        <div className="flex flex-col items-end">
                                            <span className="bg-emerald-50 text-emerald-600 text-[9px] font-black px-2 py-1 rounded-lg border border-emerald-100 uppercase tracking-tighter">
                                                Available
                                            </span>
                                            <span className="text-[10px] font-bold text-[#b3a2f2] mt-1">15m away</span>
                                        </div>
                                    </div>
                                    <h4 className="text-base font-bold text-slate-900 mb-1 group-hover:text-[#b3a2f2] transition-colors">{v.make} {v.model}</h4>
                                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        <span>Max {v.capacity_kg ? `${v.capacity_kg} KG` : 'N/A'}</span>
                                        <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Side Widgets */}
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    {/* Fleet Capacity Widget */}
                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden">
                        <div className="flex justify-between items-center mb-10 relative z-10">
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em]">Fleet Utilization</h3>
                            <button className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 hover:text-slate-600 transition-colors">
                                <MoreHorizontal size={18} />
                            </button>
                        </div>

                        <div className="relative w-48 h-48 mx-auto mb-10">
                            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="42" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                                <circle
                                    cx="50" cy="50" r="42"
                                    fill="none"
                                    stroke="#b3a2f2"
                                    strokeWidth="10"
                                    strokeDasharray="263.8"
                                    strokeDashoffset={263.8 * (1 - 0.78)}
                                    strokeLinecap="round"
                                    className="animate-[dash_2s_ease-out]"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-4xl font-black text-slate-900 tracking-tighter">78%</span>
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Utilized</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 relative z-10">
                            <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                                <span className="block text-2xl font-black text-slate-900 tracking-tighter">42</span>
                                <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Total Fleet</span>
                            </div>
                            <div className="text-center p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                                <span className="block text-2xl font-black text-[#b3a2f2] tracking-tighter">35</span>
                                <span className="text-[9px] text-slate-400 font-black uppercase tracking-widest">On Road</span>
                            </div>
                        </div>
                    </div>

                    {/* Mini Calendar or Quick Action Placeholder */}
                    <div className="bg-gradient-to-br from-[#b3a2f2] to-[#8a76e5] p-8 rounded-[32px] text-white shadow-xl shadow-[#b3a2f2]/20 relative overflow-hidden group">
                        <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700" />
                        <h3 className="text-lg font-bold mb-2 relative z-10">Global Express</h3>
                        <p className="text-sm text-white/80 font-medium mb-6 relative z-10 leading-relaxed">Fastest shipping options available for your next parcel. Get it there in 24 hours.</p>
                        <button className="w-full bg-white text-[#7c66dc] font-black text-xs uppercase tracking-widest py-4 rounded-2xl shadow-lg hover:shadow-xl hover:translate-y-[-2px] active:scale-95 transition-all relative z-10">
                            Check Rates
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
