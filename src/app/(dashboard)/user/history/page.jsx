"use client";

import { useState } from "react";

export default function HistoryPage() {
    const [filter, setFilter] = useState('All');

    const historyItems = [
        { id: 'SH-7729-AX', date: '22 Oct 2023', route: 'New York → London', recipient: 'Michael Corleone', type: 'Express', status: 'Delivered', cost: '$450.00' },
        { id: 'SH-8810-BC', date: '18 Oct 2023', route: 'Berlin → Paris', recipient: 'Thomas Shelby', type: 'Standard', status: 'Delivered', cost: '$120.50' },
        { id: 'SH-9901-DD', date: '15 Oct 2023', route: 'Tokyo → Seoul', recipient: 'Han Solo', type: 'Economy', status: 'Delivered', cost: '$89.99' },
        { id: 'SH-1122-EZ', date: '10 Oct 2023', route: 'Dubai → Mumbai', recipient: 'Tony Stark', type: 'Express', status: 'Cancelled', cost: '$0.00' },
        { id: 'SH-3344-FX', date: '05 Oct 2023', route: 'Sydney → Auckland', recipient: 'John Wick', type: 'Standard', status: 'Delivered', cost: '$210.00' },
        { id: 'SH-5566-GY', date: '01 Oct 2023', route: 'Toronto → Chicago', recipient: 'Bruce Wayne', type: 'Express', status: 'Delivered', cost: '$155.00' },
    ];

    return (
        <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 px-4 md:px-0">

            {/* Header section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">Shipment <span className="text-blue-600">History</span></h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Access all your past deliveries and financial records</p>
                </div>
                <div className="flex bg-white rounded-2xl p-1 border border-slate-100 shadow-sm">
                    {['All', 'Delivered', 'Cancelled'].map(t => (
                        <button
                            key={t}
                            onClick={() => setFilter(t)}
                            className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === t ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-900'}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {/* Quick Stats Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="relative z-10">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Completed Deliveries</span>
                        <div className="text-3xl font-black text-slate-900 tracking-tighter mt-1">118</div>
                    </div>
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 transition-opacity">
                        <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                </div>
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="relative z-10">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Expenses</span>
                        <div className="text-3xl font-black text-slate-900 tracking-tighter mt-1">$24,850</div>
                    </div>
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 transition-opacity">
                        <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3z" /></svg>
                    </div>
                </div>
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm relative overflow-hidden group">
                    <div className="relative z-10">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Average Lead Time</span>
                        <div className="text-3xl font-black text-slate-900 tracking-tighter mt-1">2.4 Days</div>
                    </div>
                    <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 transition-opacity">
                        <svg className="w-12 h-12 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                </div>
            </div>

            {/* Main Log Table */}
            <div className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                <th className="px-8 py-6 text-left">Shipment ID</th>
                                <th className="px-6 py-6 text-left">Date</th>
                                <th className="px-6 py-6 text-left">Route</th>
                                <th className="px-6 py-6 text-left">Recipient</th>
                                <th className="px-6 py-6 text-left">Service</th>
                                <th className="px-6 py-6 text-left">Status</th>
                                <th className="px-8 py-6 text-right">Cost</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {historyItems.filter(item => filter === 'All' || item.status === filter).map((item) => (
                                <tr key={item.id} className="group hover:bg-slate-50/80 transition-all cursor-pointer">
                                    <td className="px-8 py-7">
                                        <div className="text-xs font-black text-slate-900">{item.id}</div>
                                    </td>
                                    <td className="px-6 py-7">
                                        <div className="text-xs font-bold text-slate-500">{item.date}</div>
                                    </td>
                                    <td className="px-6 py-7">
                                        <div className="text-xs font-black text-slate-800">{item.route}</div>
                                    </td>
                                    <td className="px-6 py-7">
                                        <div className="flex items-center gap-3">
                                            <img src={`https://ui-avatars.com/api/?name=${item.recipient}&background=444&color=fff&bold=true`} className="w-6 h-6 rounded-full" />
                                            <div className="text-xs font-bold text-slate-600">{item.recipient}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-7">
                                        <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${item.type === 'Express' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                                            {item.type}
                                        </span>
                                    </td>
                                    <td className="px-6 py-7">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'Delivered' ? 'bg-green-500' : 'bg-red-500'}`} />
                                            <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{item.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-7 text-right">
                                        <div className="text-xs font-black text-slate-900">{item.cost}</div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination placeholder */}
                <div className="px-8 py-6 border-t border-slate-50 flex items-center justify-between">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Showing 6 of 118 records</span>
                    <div className="flex gap-2">
                        <button className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all shadow-sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        <button className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all shadow-sm">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
