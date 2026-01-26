"use client";

import { useEffect } from "react";
import { X, Clock, MapPin, Package, FileText, MessageSquare, Phone } from "lucide-react";

export default function ShipmentDetailModal({ isOpen, onClose, shipment }) {
    if (!isOpen || !shipment) return null;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[#0F172A]/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={onClose} />

            <div className="relative bg-[#F8FAFC] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-white">
                    <div>
                        <h2 className="text-lg font-bold text-[#1E3A8A]">Shipment Details</h2>
                        <span className="text-xs font-bold text-[#0D9488] uppercase tracking-wider">{shipment.id}</span>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full text-slate-400 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-200 space-y-6">

                    {/* Status & Meta */}
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                        <div>
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Status</div>
                            <div className="flex items-center gap-2">
                                <span className={`w-2.5 h-2.5 rounded-full ${shipment.status === 'Delivered' ? 'bg-emerald-500' : 'bg-blue-600'}`} />
                                <span className="text-sm font-bold text-[#1E3A8A]">{shipment.status}</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Last Update</div>
                            <div className="text-sm font-bold text-[#1E3A8A] flex items-center justify-end gap-1">
                                <Clock className="w-3.5 h-3.5 text-slate-400" /> {shipment.updated_at ? new Date(shipment.updated_at).toLocaleTimeString() : 'Just now'}
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-6">Tracking History</h3>
                        <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                            {shipment.tracking_events?.length > 0 ? (
                                shipment.tracking_events.map((event, idx) => (
                                    <div key={idx} className="relative group">
                                        <div className={`absolute -left-8 top-1.5 w-6 h-6 rounded-full border-4 border-white shadow-sm z-10 bg-[#1E3A8A]`} />
                                        <div>
                                            <div className="text-sm font-bold text-[#1E3A8A]">{event.status}</div>
                                            <div className="text-xs font-medium text-slate-500">{new Date(event.created_at).toLocaleString()}</div>
                                            <div className="text-xs font-bold text-[#0D9488] mt-0.5">{event.location || event.description}</div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-sm font-medium text-slate-400 italic py-2">Initial processing started</div>
                            )}
                        </div>
                    </div>

                    {/* Info Grid */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Weight</div>
                            <div className="text-lg font-bold text-[#1E3A8A]">{shipment.weight || '0'} KG</div>
                        </div>
                        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Service</div>
                            <div className="text-base font-bold text-[#1E3A8A] capitalize">{shipment.serviceType || 'Standard'}</div>
                        </div>
                        <div className="bg-[#b3a2f2]/10 p-5 rounded-xl border border-[#b3a2f2]/20 shadow-sm">
                            <div className="text-[10px] font-black text-[#b3a2f2] uppercase tracking-[0.2em] mb-1">Total Fee</div>
                            <div className="text-lg font-black text-slate-900">{shipment.price}</div>
                        </div>
                    </div>

                    {/* Route */}
                    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400 shrink-0">
                                <MapPin className="w-4 h-4" />
                            </div>
                            <div>
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Origin</div>
                                <div className="text-sm font-bold text-[#1E3A8A]">{shipment.origin}</div>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-[#0D9488]/10 rounded-lg flex items-center justify-center text-[#0D9488] shrink-0">
                                <MapPin className="w-4 h-4" />
                            </div>
                            <div>
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Destination</div>
                                <div className="text-sm font-bold text-[#1E3A8A]">{shipment.destination}</div>
                            </div>
                        </div>
                    </div>

                    {/* Courier Information */}
                    {shipment.driver?.profile && (
                        <div className="bg-[#b3a2f2]/5 p-6 rounded-xl border border-[#b3a2f2]/10 space-y-4">
                            <h3 className="text-[10px] font-black text-[#b3a2f2] uppercase tracking-[0.2em]">Courier Information</h3>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-white border border-[#b3a2f2]/20 flex items-center justify-center text-[#b3a2f2] font-black text-lg">
                                        {shipment.driver.profile.first_name?.[0]}{shipment.driver.profile.last_name?.[0]}
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-slate-900">{shipment.driver.profile.first_name} {shipment.driver.profile.last_name}</div>
                                        <div className="text-[10px] text-slate-500 font-medium">{shipment.driver.profile.email}</div>
                                    </div>
                                </div>
                                {shipment.driver.profile.phone && (
                                    <a
                                        href={`tel:${shipment.driver.profile.phone}`}
                                        className="flex items-center gap-2 px-4 py-2 bg-white text-[#b3a2f2] border border-[#b3a2f2]/20 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-[#b3a2f2] hover:text-white transition-all shadow-sm active:scale-95"
                                    >
                                        <Phone size={14} />
                                        Call Courier
                                    </a>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-slate-200 bg-white flex gap-3">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-50 text-slate-600 text-sm font-bold uppercase tracking-wider rounded-xl hover:bg-slate-100 transition-all">
                        <FileText className="w-4 h-4" /> PDF Invoice
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-[#1E3A8A] text-white text-sm font-bold uppercase tracking-wider rounded-xl shadow-lg shadow-blue-900/20 hover:bg-blue-900 transition-all">
                        <MessageSquare className="w-4 h-4" /> Support
                    </button>
                </div>

            </div>
        </div>
    );
}
