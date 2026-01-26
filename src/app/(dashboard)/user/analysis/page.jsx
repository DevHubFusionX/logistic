"use client";

import { useState } from "react";

export default function AnalysisPage() {
    const [selectedTab, setSelectedTab] = useState('Overview');

    const userMetrics = [
        { label: 'Active Shipments', value: '18', sub: '3 arriving today', color: 'blue' },
        { label: 'Total Shipping Spend', value: '$4,250', sub: '12% under budget', color: 'purple' },
        { label: 'Sustainability Score', value: 'A+', sub: '94% carbon offset', color: 'green' },
        { label: 'On-Time Delivery', value: '98.4%', sub: 'Last 90 days', color: 'orange' },
    ];

    const topDestinations = [
        { name: 'London, UK', status: 'Frequent', volume: '12 shipments', speed: '2.4 days' },
        { name: 'New York, USA', status: 'Priority', volume: '8 shipments', speed: '1.8 days' },
        { name: 'Berlin, Germany', status: 'Active', volume: '5 shipments', speed: '3.1 days' },
        { name: 'Tokyo, Japan', status: 'Occasional', volume: '2 shipments', speed: '4.5 days' },
    ];

    return (
        <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 px-4 md:px-0">

            {/* User-Centric Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">My Shipping <span className="text-blue-600">Report</span></h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Personalized logistics performance & private shipment mapping</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-white border border-slate-100 rounded-2xl px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-slate-50 transition-all shadow-sm group">
                        <span className="flex items-center gap-2">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                            Download PDF
                        </span>
                    </button>
                    <button className="bg-blue-600 text-white rounded-2xl px-6 py-3 text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/20 hover:bg-blue-700 transition-all">My Settings</button>
                </div>
            </div>

            {/* Personal Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {userMetrics.map((m, i) => (
                    <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/40 transition-all group relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{m.label}</span>
                                <div className={`w-2 h-2 rounded-full bg-${m.color}-500`} />
                            </div>
                            <div className="flex items-baseline gap-3">
                                <h2 className="text-3xl font-black text-slate-900 tracking-tighter">{m.value}</h2>
                                <span className="text-[10px] font-black text-green-500 uppercase">{m.sub}</span>
                            </div>
                        </div>
                        <div className={`absolute -bottom-1 left-0 h-1 bg-${m.color}-600 rounded-full transition-all duration-1000 w-0 group-hover:w-full`} />
                    </div>
                ))}
            </div>

            {/* Private Journey Section */}
            <div className="grid grid-cols-12 gap-8">

                {/* Personal Active Map */}
                <div className="col-span-12 lg:col-span-8 bg-slate-950 rounded-[48px] p-8 md:p-12 shadow-2xl relative overflow-hidden group border border-slate-900">
                    <div className="relative z-10 flex flex-col h-full">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-6">
                            <div>
                                <h3 className="text-xl font-black text-white tracking-widest uppercase">My Delivery Network</h3>
                                <div className="flex items-center gap-2 mt-1">
                                    <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse" />
                                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Tracking for 18 parcels</span>
                                </div>
                            </div>
                            <div className="flex bg-white/5 backdrop-blur-md rounded-2xl p-1 border border-white/10 self-start">
                                {['Overview', 'Destinations', 'Timeline'].map(tab => (
                                    <button
                                        key={tab}
                                        onClick={() => setSelectedTab(tab)}
                                        className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${selectedTab === tab ? 'bg-white text-slate-900 shadow-lg' : 'text-slate-500 hover:text-white'}`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Interactive User Map */}
                        <div className="flex-1 relative min-h-[400px] flex items-center justify-center">
                            <svg className="w-full h-full text-white/5" viewBox="0 0 800 400" fill="currentColor">
                                {/* Path for User's Active Shipment */}
                                <path d="M200,120 Q300,50 450,180" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="6,6" className="opacity-20" />
                                <path d="M200,120 Q300,50 450,180" fill="none" stroke="url(#userGradient)" strokeWidth="3" strokeDasharray="300" strokeDashoffset="300" className="animate-[dash_4s_ease-in-out_infinite]" />

                                {/* Points of Interest (User's Recent Destinations) */}
                                <circle cx="200" cy="120" r="4" className="fill-blue-500" />
                                <circle cx="200" cy="120" r="12" className="stroke-blue-500/20 fill-none animate-ping" />

                                <circle cx="450" cy="180" r="4" className="fill-purple-500" />
                                <circle cx="600" cy="100" r="4" className="fill-blue-400" />
                                <circle cx="300" cy="250" r="4" className="fill-green-400" />

                                <defs>
                                    <linearGradient id="userGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#3B82F6" />
                                        <stop offset="100%" stopColor="#9333EA" />
                                    </linearGradient>
                                </defs>
                            </svg>

                            {/* Personal Shipment Toast Information */}
                            <div className="absolute top-1/4 left-1/3 p-4 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[24px] shadow-2xl max-w-[200px] animate-in zoom-in-90 duration-700">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                    </div>
                                    <div>
                                        <div className="text-[8px] font-black text-blue-400 uppercase tracking-widest leading-none">In Transit</div>
                                        <div className="text-xs font-black text-white">NYC → LHR</div>
                                    </div>
                                </div>
                                <div className="h-1 bg-white/10 w-full rounded-full overflow-hidden">
                                    <div className="h-full bg-blue-500 w-[65%] shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                                </div>
                                <div className="mt-2 text-[9px] font-bold text-slate-400 uppercase tracking-widest text-center">ETA: 4h 20m</div>
                            </div>
                        </div>

                        {/* User Address Favorites */}
                        <div className="mt-12 flex items-center gap-8 py-8 border-t border-white/5">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 bg-blue-500 rounded-full" />
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Home Base</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 bg-purple-500 rounded-full" />
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Frequent Office</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 bg-green-500 rounded-full" />
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Saved Warehouses</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* User Dest sidebar */}
                <div className="col-span-12 lg:col-span-4 space-y-8">
                    <div className="bg-white rounded-[48px] p-8 border border-slate-100 shadow-sm">
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6">Top Destinations</h3>
                        <div className="space-y-6">
                            {topDestinations.map((dest, i) => (
                                <div key={i} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-all cursor-pointer group">
                                    <div className="flex gap-4 items-center">
                                        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                                        </div>
                                        <div>
                                            <div className="text-sm font-black text-slate-900">{dest.name}</div>
                                            <div className="text-[9px] font-bold text-blue-600 uppercase tracking-widest leading-none mt-1">{dest.status}</div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-black text-slate-900">{dest.volume}</div>
                                        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Avg {dest.speed}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Personal Optimization */}
                    <div className="bg-slate-900 rounded-[48px] p-8 text-white relative overflow-hidden group shadow-2xl">
                        <div className="relative z-10">
                            <h3 className="text-lg font-black tracking-tight uppercase mb-2">Save on Shipping</h3>
                            <p className="text-[10px] font-bold opacity-50 uppercase tracking-widest mb-8 leading-relaxed">Book 4 days earlier to save up to 24% on your frequent routes.</p>
                            <div className="flex items-end justify-between">
                                <div className="bg-white/10 p-4 rounded-3xl backdrop-blur-md border border-white/5">
                                    <div className="text-2xl font-black">$850.00</div>
                                    <div className="text-[9px] font-black uppercase tracking-widest opacity-60">Estimated Savings</div>
                                </div>
                                <button className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row Activity */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm col-span-1 lg:col-span-2">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">My Shipping Activity</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Monthly parcel volume comparison</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-blue-600" />
                                <span className="text-[9px] font-bold text-slate-500 uppercase">This Year</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-slate-200" />
                                <span className="text-[9px] font-bold text-slate-500 uppercase">Last Year</span>
                            </div>
                        </div>
                    </div>
                    <div className="h-56 w-full flex items-end gap-5 px-4 mb-4">
                        {[40, 65, 45, 90, 85, 60, 75, 55, 95, 80, 70, 88].map((h, i) => (
                            <div key={i} className="flex-1 group relative">
                                <div
                                    className={`w-full rounded-t-2xl transition-all duration-1000 ${i === 8 ? 'bg-blue-600' : 'bg-slate-100 group-hover:bg-blue-200'}`}
                                    style={{ height: `${h}%` }}
                                />
                                {i % 2 === 0 && <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[9px] font-black text-slate-400 uppercase">{['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'][i / 2]}</span>}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Personal Goal Widget */}
                <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm flex flex-col justify-between">
                    <div>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-2">Loyalty Tier</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-relaxed">2,450 points until Platinum Member</p>
                    </div>
                    <div className="flex items-center justify-center p-6">
                        <div className="w-32 h-32 rounded-full border-[12px] border-slate-50 relative flex items-center justify-center">
                            <svg className="absolute inset-0 w-full h-full -rotate-90">
                                <circle cx="64" cy="64" r="52" className="fill-none stroke-blue-600 stroke-[12px]" strokeDasharray="327" strokeDashoffset="82" />
                            </svg>
                            <span className="text-3xl font-black text-slate-900">75%</span>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                            <span>Silver</span>
                            <span className="text-blue-600">Gold</span>
                        </div>
                        <button className="w-full py-4 border-2 border-slate-100 text-slate-900 rounded-[24px] text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all">Redeem Rewards</button>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes dash {
                    to {
                        stroke-dashoffset: 0;
                    }
                }
            `}</style>
        </div>
    );
}
