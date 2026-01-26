"use client";

import { useEffect, useState } from "react";
import { Package, CheckCircle, Users, Eye, Loader2 } from "lucide-react";
import { analyticsService, shipmentService } from "@/services";

export default function AdminOverviewPage() {
    const [selectedTimeframe, setSelectedTimeframe] = useState('Today');
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(null);
    const [recentShipments, setRecentShipments] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [dashboardData, shipmentsData, marginData] = await Promise.all([
                    analyticsService.getDashboardSummary(),
                    shipmentService.getAll({ limit: 4 }),
                    analyticsService.getProfitMargin()
                ]);

                setStats({ ...dashboardData, margin: marginData });
                setRecentShipments(shipmentsData.shipments || []);
            } catch (err) {
                console.error("Failed to fetch dashboard data:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const kpis = [
        {
            label: 'Total Shipments',
            value: stats?.shipments?.total || '0',
            trend: '+0%',
            isSpecial: false,
            icon: <Package size={24} />
        },
        {
            label: 'Completed Shipments',
            value: stats?.shipments?.delivered || '0',
            trend: '+0%',
            isSpecial: true,
            icon: <CheckCircle size={24} />
        },
        {
            label: 'New Customers',
            value: stats?.customers || '0',
            trend: '+0%',
            isSpecial: false,
            icon: <Users size={24} />
        },
        {
            label: 'Total Returns',
            value: stats?.shipments?.returned || '0',
            trend: '+0%',
            isSpecial: false,
            icon: <Eye size={24} />
        },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-[#b3a2f2]" />
            </div>
        );
    }


    return (
        <div className="space-y-6">
            {/* KPI Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map((kpi, i) => (
                    <div
                        key={i}
                        className={`relative overflow-hidden rounded-[28px] p-6 h-40 flex flex-col justify-between transition-all hover:translate-y-[-4px] hover:shadow-2xl group ${kpi.isSpecial
                            ? 'bg-gradient-to-br from-[#b3a2f2] to-[#8a76e5] text-white shadow-[0_20px_40px_rgba(179,162,242,0.2)]'
                            : 'bg-[#141417] text-white border border-white/5'
                            }`}
                    >
                        {/* Dotted Pattern Background */}
                        {!kpi.isSpecial && (
                            <div className="absolute top-4 right-4 grid grid-cols-8 gap-1.5 opacity-20 pointer-events-none">
                                {Array.from({ length: 24 }).map((_, idx) => (
                                    <div key={idx} className="w-0.5 h-0.5 bg-gray-400 rounded-full"></div>
                                ))}
                            </div>
                        )}

                        <div className="flex justify-between items-start z-10 w-full">
                            {/* Icon Container */}
                            <div className={`w-12 h-12 rounded-[18px] flex items-center justify-center border transition-all duration-500 ${kpi.isSpecial
                                ? 'bg-white/10 border-white/20'
                                : 'bg-black border-[#2a2a2e] shadow-[0_4px_12px_rgba(0,0,0,0.5)]'
                                }`}>
                                <span className={`text-xl ${kpi.isSpecial ? 'text-white' : 'text-[#b3a2f2]'}`}>{kpi.icon}</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-end z-10 w-full mt-auto">
                            {/* Detailed Sparkline */}
                            <div className="relative w-32 h-12 -ml-2">
                                <svg viewBox="0 0 120 40" className="w-full h-full" fill="none">
                                    <path
                                        d="M0,20 C10,20 20,20 30,20 C40,20 50,30 60,35"
                                        stroke={kpi.isSpecial ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'}
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M30,20 C40,20 50,30 60,35"
                                        stroke={kpi.isSpecial ? 'white' : '#b3a2f2'}
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M60,35 C70,40 90,20 120,20"
                                        stroke={kpi.isSpecial ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)'}
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    />
                                    <circle cx="30" cy="20" r="2" fill={kpi.isSpecial ? 'white' : '#b3a2f2'} className="animate-pulse shadow-[0_0_8px_white]" />
                                    <circle cx="60" cy="35" r="2" fill={kpi.isSpecial ? 'white' : '#b3a2f2'} className="animate-pulse" />

                                    <text
                                        x="35"
                                        y="15"
                                        className={`text-[8px] font-bold fill-current ${kpi.isSpecial ? 'text-white' : 'text-[#b3a2f2]'}`}
                                        transform="rotate(15 35 15)"
                                    >
                                        {kpi.trend}
                                    </text>
                                </svg>
                            </div>

                            {/* Label and Value */}
                            <div className="flex flex-col items-end text-right">
                                <span className={`text-[10px] font-medium tracking-wide mb-1 ${kpi.isSpecial ? 'text-white/80' : 'text-gray-500'}`}>
                                    {kpi.label}
                                </span>
                                <span className="text-3xl font-bold tracking-tighter leading-none">
                                    {kpi.value}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Area: Map and Profit Margin */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Live Shipment Tracking Map */}
                <div className="lg:col-span-2 bg-[#141417] rounded-[32px] p-8 relative overflow-hidden h-[450px]">
                    <div className="flex justify-between items-center mb-8 relative z-10">
                        <h3 className="text-lg font-medium text-gray-200">Live Shipment Tracking</h3>
                        <div className="flex gap-4">
                            <select className="bg-transparent text-[10px] text-gray-500 border-none outline-none cursor-pointer hover:text-gray-300">
                                <option>Ground Shipping</option>
                            </select>
                            <select className="bg-transparent text-[10px] text-gray-500 border-none outline-none cursor-pointer hover:text-gray-300">
                                <option>Ongoing</option>
                            </select>
                            <select className="bg-transparent text-[10px] text-gray-500 border-none outline-none cursor-pointer hover:text-gray-300">
                                <option>Today</option>
                            </select>
                        </div>
                    </div>

                    {/* Dotted Map Background Simulation */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none p-12 overflow-hidden">
                        <div className="grid grid-cols-60 gap-1 content-center h-full">
                            {Array.from({ length: 1200 }).map((_, i) => (
                                <div key={i} className="w-1 h-1 bg-white/40 rounded-full"></div>
                            ))}
                        </div>
                        {/* Map Connection Lines */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 400">
                            <path d="M200,150 Q400,50 600,250" stroke="#b3a2f2" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.5" />
                            <path d="M150,250 Q300,300 500,100" stroke="#b3a2f2" strokeWidth="1" strokeDasharray="4 4" fill="none" opacity="0.3" />
                            <circle cx="200" cy="150" r="3" fill="#b3a2f2" />
                            <circle cx="600" cy="250" r="3" fill="#b3a2f2" />
                        </svg>
                    </div>

                    {/* Shipment Detail Card Overlay */}
                    <div className="absolute bottom-8 left-8 w-64 bg-[#1a1a1e]/80 backdrop-blur-xl border border-white/5 rounded-2xl p-5 z-20 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <p className="text-[10px] text-gray-500 font-medium">SHPMT-6373-2537</p>
                            <span className="bg-white text-[10px] text-black px-3 py-1 rounded-full font-bold">Out for Delivery</span>
                        </div>
                        <p className="text-[10px] text-gray-400 mb-1">Estimated Delivery Time</p>
                        <p className="text-sm font-bold text-white mb-4">By 11:00 PM</p>

                        <div className="relative h-px bg-white/10 mb-4">
                            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
                            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2 border-2 border-white rounded-full bg-[#1a1a1e]"></div>
                            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-3 h-3 bg-[#b3a2f2] rounded-full shadow-[0_0_10px_#b3a2f2]"></div>
                        </div>

                        <div className="flex justify-between items-center text-[10px] text-gray-400">
                            <span>Paris, France</span>
                            <span>Tokyo, Japan</span>
                        </div>
                    </div>
                </div>

                {/* Profit Margin Gauge */}
                <div className="bg-[#141417] rounded-[32px] p-8 flex flex-col items-center justify-between h-[450px]">
                    <div className="w-full flex justify-between items-center px-2">
                        <h3 className="text-lg font-medium text-gray-200">Profit Margin</h3>
                        <div className="bg-[#1a1a1e] border border-white/5 rounded-full px-4 py-1.5 flex items-center gap-2 cursor-pointer hover:border-white/20 transition-all">
                            <span className="text-[10px] text-gray-400 font-medium">Today</span>
                            <svg className="w-2.5 h-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </div>
                    </div>

                    <div className="relative w-64 h-64 flex items-center justify-center">
                        {/* Diagonal Stripe Pattern Background */}
                        <div className="absolute inset-4 rounded-full overflow-hidden opacity-10">
                            <svg width="100%" height="100%">
                                <pattern id="diagonalHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
                                    <line x1="0" y1="0" x2="0" y2="10" style={{ stroke: 'white', strokeWidth: 2 }} />
                                </pattern>
                                <rect width="100%" height="100%" fill="url(#diagonalHatch)" />
                            </svg>
                        </div>

                        {/* Circular Progress */}
                        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                            {/* Track */}
                            <circle
                                cx="50"
                                cy="50"
                                r="40"
                                fill="none"
                                stroke="#1a1a1e"
                                strokeWidth="12"
                            />
                            {/* Progress */}
                            <circle
                                cx="50"
                                cy="50"
                                r="40"
                                fill="none"
                                stroke="#8a76e5"
                                strokeWidth="12"
                                strokeDasharray="251.2"
                                strokeDashoffset={251.2 * (1 - (stats?.margin?.margin || 0) / 100)}
                                strokeLinecap="round"
                            />
                        </svg>

                        {/* Center Text */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-5xl font-bold text-white tracking-tight">
                                {Math.round(stats?.margin?.margin || 0)}%
                            </span>
                        </div>
                    </div>

                    <div className="text-center w-full">
                        <p className="text-[12px] text-gray-500 mb-1 font-medium">Gross Profit</p>
                        <p className="text-4xl font-bold text-white tracking-tight">
                            ${stats?.margin?.grossProfit?.toLocaleString() || '0'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Bottom Row: Error Summary and Recent Shipments */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Shipment Error Summary */}
                <div className="lg:col-span-4 bg-[#141417] rounded-[32px] p-8 h-[400px] flex flex-col">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-lg font-medium text-gray-200">Shipment Error Summary</h3>
                        <select className="bg-transparent text-[10px] text-gray-500 border-none outline-none cursor-pointer">
                            <option>Week</option>
                        </select>
                    </div>

                    <div className="flex-1 relative mt-12">
                        <svg className="w-full h-full" viewBox="0 0 200 100">
                            <path d="M0,80 Q25,85 50,60 T100,20 T150,90 T200,80" stroke="#b3a2f2" strokeWidth="2" fill="none" />
                            <circle cx="100" cy="20" r="4" fill="white" />
                            <rect x="75" y="30" width="50" height="20" rx="4" fill="#1a1a1e" stroke="white/5" strokeWidth="0.5" />
                            <text x="100" y="42" textAnchor="middle" fill="white" fontSize="6">Shipment Error Rate</text>
                            <text x="100" y="47" textAnchor="middle" fill="white" fontSize="4" opacity="0.5">12%</text>
                        </svg>
                    </div>

                    <div className="flex justify-between text-[10px] text-gray-600 mt-4 px-2">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                            <span key={i} className={i === 3 ? 'text-[#b3a2f2]' : ''}>{d}</span>
                        ))}
                    </div>
                </div>

                {/* Recent Shipments Table */}
                <div className="lg:col-span-8 bg-[#141417] rounded-[32px] p-8 overflow-hidden min-h-[400px] flex flex-col">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <h3 className="text-lg font-medium text-gray-200">Recent Shipments</h3>
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto">
                            <div className="relative w-full sm:w-auto">
                                <input type="text" placeholder="Search here..." className="bg-transparent text-xs text-gray-500 border-none outline-none w-full sm:w-32 focus:w-full sm:focus:w-48 transition-all" />
                                <svg className="w-3 h-3 text-gray-600 absolute right-0 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            </div>
                            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                                <button className="text-[10px] text-gray-400 flex items-center gap-1 hover:text-white transition-all">
                                    <span>Export</span>
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </button>
                                <div className="flex gap-4">
                                    <button className="text-[10px] text-gray-400 hover:text-white transition-all">All</button>
                                    <button className="text-[10px] text-gray-400 hover:text-white transition-all">Week</button>
                                    <button className="text-[10px] text-[#b3a2f2] hover:text-white transition-all underline decoration-[#b3a2f2] underline-offset-4">View All</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="text-[10px] text-gray-500 font-medium border-b border-white/5 uppercase tracking-wider">
                                    <th className="pb-4 font-normal">Shipment ID ⇅</th>
                                    <th className="pb-4 font-normal">Carrier Name</th>
                                    <th className="pb-4 font-normal">Customer Name ⇅</th>
                                    <th className="pb-4 font-normal">Shipping Date ⇅</th>
                                    <th className="pb-4 font-normal">Origin</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {recentShipments.map((ship, idx) => (
                                    <tr key={idx} className="text-xs group hover:bg-white/[0.02] transition-colors">
                                        <td className="py-4 text-gray-400 font-medium">{ship.tracking_number}</td>
                                        <td className="py-4 text-gray-400 capitalize">{ship.service_type}</td>
                                        <td className="py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[8px] text-gray-400 capitalize">
                                                    {(ship.sender?.first_name?.[0] || '') + (ship.sender?.last_name?.[0] || '')}
                                                </div>
                                                <span className="text-gray-200">
                                                    {ship.sender ? `${ship.sender.first_name} ${ship.sender.last_name}` : ship.receiver_name}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-gray-400">{new Date(ship.created_at).toLocaleDateString()}</td>
                                        <td className="py-4 text-gray-400">{ship.origin}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
