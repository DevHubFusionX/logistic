"use client";

import { useState } from "react";

export default function NotificationsPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = [
        { name: 'All', count: 12 },
        { name: 'Shipments', count: 5 },
        { name: 'Financial', count: 2 },
        { name: 'Security', count: 1 },
        { name: 'System', count: 4 },
    ];

    const notifications = [
        { id: 1, category: 'Shipments', title: 'Shipment Delivered', message: 'Your package #SH-7729-AX has been delivered to London Hub.', time: '2 mins ago', isNew: true, icon: '📦' },
        { id: 2, category: 'System', title: 'Account Verified', message: 'Your business account details have been successfully verified.', time: '1 hour ago', isNew: true, icon: '🛡️' },
        { id: 3, category: 'Financial', title: 'Invoice Paid', message: 'Payment for #INV-2900 was processed successfully.', time: '4 hours ago', isNew: false, icon: '💰' },
        { id: 4, category: 'Shipments', title: 'Route Delayed', message: 'Severe weather in Germany may delay #SH-8810-BC by 4 hours.', time: 'Yesterday', isNew: false, icon: '⚠️' },
        { id: 5, category: 'Security', title: 'New Login Detected', message: 'A new login from Chrome on Windows was detected for your account.', time: '2 days ago', isNew: false, icon: '🔓' },
        { id: 6, category: 'System', title: 'New Feature Available', message: 'You can now export specialized customs reports directly from history.', time: '3 days ago', isNew: false, icon: '🚀' },
    ];

    return (
        <div className="max-w-[1000px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20 px-4 md:px-0">

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight uppercase">Notification <span className="text-blue-600">Center</span></h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mt-2">Manage your alerts and real-time updates</p>
                </div>
                <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest border-b-2 border-transparent hover:border-blue-600 transition-all pb-1 w-fit">Mark all as read</button>
            </div>

            <div className="grid grid-cols-12 gap-8">

                {/* Categories Sidebar */}
                <div className="col-span-12 lg:col-span-4 space-y-2">
                    {categories.map(cat => (
                        <button
                            key={cat.name}
                            onClick={() => setSelectedCategory(cat.name)}
                            className={`w-full flex items-center justify-between p-5 rounded-[24px] transition-all group ${selectedCategory === cat.name ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/20' : 'bg-white text-slate-500 hover:bg-slate-50 border border-slate-100/50'}`}
                        >
                            <span className="text-[10px] font-black uppercase tracking-widest leading-none">{cat.name}</span>
                            <span className={`text-[10px] font-black px-2.5 py-1 rounded-lg ${selectedCategory === cat.name ? 'bg-white/10 text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-slate-100 group-hover:text-slate-600'}`}>{cat.count}</span>
                        </button>
                    ))}
                </div>

                {/* Notifications Feed */}
                <div className="col-span-12 lg:col-span-8 space-y-4">
                    {notifications.filter(n => selectedCategory === 'All' || n.category === selectedCategory).map(notif => (
                        <div key={notif.id} className={`bg-white p-6 md:p-8 rounded-[32px] border border-slate-100 shadow-sm transition-all hover:shadow-xl hover:shadow-slate-200/50 relative overflow-hidden group cursor-pointer ${notif.isNew ? 'ring-2 ring-blue-600/5' : ''}`}>

                            {notif.isNew && (
                                <div className="absolute top-8 right-8">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-ping" />
                                </div>
                            )}

                            <div className="flex gap-6">
                                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl shadow-sm shrink-0">
                                    {notif.icon}
                                </div>
                                <div className="space-y-1.5 flex-1">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{notif.category}</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{notif.time}</span>
                                    </div>
                                    <h3 className="text-base font-black text-slate-900 tracking-tight leading-none mb-1 group-hover:text-blue-600 transition-colors uppercase">{notif.title}</h3>
                                    <p className="text-[11px] font-bold text-slate-500 leading-relaxed max-w-[450px]">{notif.message}</p>
                                </div>
                            </div>
                        </div>
                    ))}

                    <div className="pt-8 text-center">
                        <button className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] hover:text-slate-900 transition-all">Show older notifications</button>
                    </div>
                </div>

            </div>
        </div>
    );
}
