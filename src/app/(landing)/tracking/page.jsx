"use client";

import { useState } from "react";
import { Search, MapPin, Clock, ShieldCheck, AlertCircle, CheckCircle2, Truck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TrackingPage() {
    const [trackingId, setTrackingId] = useState("");
    const [isSearching, setIsSearching] = useState(false);
    const [result, setResult] = useState(null);

    const handleTrack = (e) => {
        e.preventDefault();
        if (!trackingId) return;
        setIsSearching(true);
        // Simulate tracking search
        setTimeout(() => {
            setResult({
                id: trackingId.toUpperCase(),
                status: "In Transit",
                origin: "Lagos, Nigeria",
                destination: "Abuja, Nigeria",
                currentLocation: "Ibadan, Nigeria",
                eta: "Tomorrow, 2:00 PM",
                autoResolved: true,
                resolutionLog: [
                    { time: "2 hours ago", event: "Traffic bottleneck detected in Ibadan." },
                    { time: "1.5 hours ago", event: "Auto-Resolution: Rerouted via alternate state road." },
                    { time: "1 hour ago", event: "Shield Active: Shipment resumed on new path." }
                ]
            });
            setIsSearching(false);
        }, 1500);
    };

    return (
        <main className="min-h-screen bg-white relative overflow-hidden flex flex-col items-center pt-32 pb-20 px-6">

            {/* Animated Background Text (Light Theme) */}
            <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
                <motion.div
                    className="whitespace-nowrap text-[20vw] font-black text-[#b3a2f2] leading-none"
                    animate={{ x: [0, -1000] }}
                    transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
                >
                    TRACKING LIVE STATUS TRACKING LIVE STATUS
                </motion.div>
            </div>

            {/* Background Gradient Mesh */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#b3a2f2]/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#b3a2f2]/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#b3a2f2]/10 border border-[#b3a2f2]/30 rounded-full text-[10px] font-black tracking-[0.2em] uppercase text-[#7c66dc] backdrop-blur-md mb-6">
                        Real-time Visibility
                    </div>
                    <h1 className="text-5xl md:text-7xl font-serif font-medium text-slate-900 mb-6 tracking-tight">
                        Track Your <span className="italic text-[#b3a2f2]">Peace</span>
                    </h1>
                    <p className="text-slate-500 text-lg max-w-xl mx-auto leading-relaxed font-medium">
                        Enter your tracking ID to see the invisible shield in action. Our auto-resolution layer is guarding every mile.
                    </p>
                </motion.div>

                {/* Tracking Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="w-full bg-white border border-slate-100 rounded-[48px] p-8 md:p-12 shadow-2xl shadow-slate-200/50 relative overflow-hidden"
                >
                    {/* Input Section */}
                    <form onSubmit={handleTrack} className="relative mb-16">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#b3a2f2] to-[#8a76e5] rounded-[24px] blur opacity-10 group-hover:opacity-20 transition duration-500" />
                            <input
                                type="text"
                                value={trackingId}
                                onChange={(e) => setTrackingId(e.target.value)}
                                placeholder="Enter tracking number (e.g., LP-998-XT)"
                                className="relative w-full bg-slate-50 border border-slate-200 rounded-[22px] px-8 py-7 text-slate-900 text-lg placeholder:text-slate-400 font-medium focus:outline-none focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10 transition-all shadow-inner"
                            />
                            <button
                                type="submit"
                                disabled={isSearching}
                                className="absolute right-3 top-3 bottom-3 px-10 bg-[#b3a2f2] text-white font-black text-xs uppercase tracking-widest rounded-[18px] hover:bg-[#9a89e0] transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-[#b3a2f2]/20"
                            >
                                {isSearching ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        <Search className="w-4 h-4" />
                                        <span className="hidden sm:inline">Track Shipment</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    {/* Results / Empty State */}
                    <AnimatePresence mode="wait">
                        {result ? (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="space-y-12"
                            >
                                {/* Status Header */}
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-10 border-b border-slate-50">
                                    <div>
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-2 h-2 rounded-full bg-[#b3a2f2] animate-pulse" />
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block">Shipment ID: {result.id}</span>
                                        </div>
                                        <h2 className="text-4xl font-black text-slate-900 tracking-tighter">{result.status}</h2>
                                    </div>
                                    {result.autoResolved && (
                                        <div className="flex items-center gap-4 px-6 py-4 bg-[#b3a2f2]/5 border border-[#b3a2f2]/20 rounded-2xl shadow-sm">
                                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#b3a2f2] shadow-sm border border-[#b3a2f2]/10">
                                                <ShieldCheck size={20} />
                                            </div>
                                            <div>
                                                <span className="text-[10px] font-black text-[#b3a2f2] uppercase tracking-widest block">Auto-Resolution</span>
                                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Protection</span>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Details Grid */}
                                <div className="grid md:grid-cols-3 gap-8">
                                    <div className="space-y-4">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Origin Point</span>
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100"><MapPin size={20} className="text-[#b3a2f2]" /></div>
                                            <span className="font-black text-lg text-slate-900 tracking-tight">{result.origin}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Final Destination</span>
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-[#b3a2f2]/10 rounded-2xl border border-[#b3a2f2]/20"><MapPin size={20} className="text-[#b3a2f2]" /></div>
                                            <span className="font-black text-lg text-slate-900 tracking-tight">{result.destination}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Estimated Arrival</span>
                                        <div className="flex items-center gap-4">
                                            <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100"><Clock size={20} className="text-[#b3a2f2]" /></div>
                                            <span className="font-black text-lg text-slate-900 tracking-tight">{result.eta}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Resolution Log */}
                                <div className="bg-slate-50/50 rounded-[32px] p-8 md:p-10 border border-slate-100">
                                    <div className="flex justify-between items-center mb-10">
                                        <h3 className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-[#b3a2f2]"></div>
                                            Live Chronicle
                                        </h3>
                                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Verified by AI Layer</span>
                                    </div>
                                    <div className="relative space-y-10 pl-2">
                                        {/* Timeline Line */}
                                        <div className="absolute left-[5.5px] top-2 bottom-2 w-1 bg-slate-100 rounded-full" />

                                        {result.resolutionLog.map((log, i) => (
                                            <div key={i} className={`relative flex gap-8 group/item transition-all duration-300 ${i !== 0 ? 'opacity-40 hover:opacity-100' : ''}`}>
                                                <div className={`w-3 h-3 rounded-full ring-4 ring-white mt-1.5 relative z-10 shrink-0 transition-transform group-hover/item:scale-125 ${i === 0 ? 'bg-[#b3a2f2] shadow-lg shadow-[#b3a2f2]/40' : 'bg-slate-200'}`} />
                                                <div className="space-y-1">
                                                    <div className={`text-[10px] font-black uppercase tracking-widest ${i === 0 ? 'text-[#b3a2f2]' : 'text-slate-400'}`}>{log.time}</div>
                                                    <div className="text-slate-700 font-bold leading-relaxed">{log.event}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="grid lg:grid-cols-3 gap-8"
                            >
                                <div className="p-10 bg-slate-50/30 border border-slate-100 rounded-[40px] hover:bg-white hover:border-[#b3a2f2]/20 shadow-sm transition-all duration-500 group cursor-default">
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#b3a2f2] group-hover:text-white group-hover:rotate-12 transition-all duration-500 shadow-sm border border-slate-50">
                                        <ShieldCheck size={28} className="text-[#b3a2f2] group-hover:text-white" />
                                    </div>
                                    <h3 className="text-slate-900 font-black text-lg tracking-tighter mb-4">Built-in Protection</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed font-medium">Our AI layer resolves disputes with carriers autonomously, ensuring constant flow.</p>
                                </div>
                                <div className="p-10 bg-slate-50/30 border border-slate-100 rounded-[40px] hover:bg-white hover:border-[#b3a2f2]/20 shadow-sm transition-all duration-500 group cursor-default">
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#b3a2f2] group-hover:text-white group-hover:rotate-12 transition-all duration-500 shadow-sm border border-slate-50">
                                        <Truck size={28} className="text-[#b3a2f2] group-hover:text-white" />
                                    </div>
                                    <h3 className="text-slate-900 font-black text-lg tracking-tighter mb-4">Predictive Fixes</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed font-medium">We bypass traffic and infrastructure failures before your shipment even gets there.</p>
                                </div>
                                <div className="p-10 bg-slate-50/30 border border-slate-100 rounded-[40px] hover:bg-white hover:border-[#b3a2f2]/20 shadow-sm transition-all duration-500 group cursor-default">
                                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#b3a2f2] group-hover:text-white group-hover:rotate-12 transition-all duration-500 shadow-sm border border-slate-50">
                                        <CheckCircle2 size={28} className="text-[#b3a2f2] group-hover:text-white" />
                                    </div>
                                    <h3 className="text-slate-900 font-black text-lg tracking-tighter mb-4">Nigerian Coverage</h3>
                                    <p className="text-sm text-slate-400 leading-relaxed font-medium">Deep localization for every Nigerian state, handling local hurdles with ease.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </main>
    );
}
