"use client";

import { MessageSquare, Phone } from "lucide-react";

/**
 * DriverInfoCard Component
 * Displays driver/manager information with contact actions
 */
export default function DriverInfoCard({
    name = "Brenda Hancock",
    role = "Logistics Manager",
    onChat,
    onCall,
    className = ""
}) {
    return (
        <div className={`bg-[#1E3A8A] text-white rounded-2xl p-6 shadow-lg shadow-blue-900/20 relative overflow-hidden group ${className}`}>
            <div className="relative z-10">
                <h3 className="text-lg font-bold mb-1">{name}</h3>
                <p className="text-[10px] font-medium text-blue-200 uppercase tracking-widest mb-6">
                    {role}
                </p>

                <div className="flex gap-3">
                    <button
                        onClick={onChat}
                        className="flex-1 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all"
                    >
                        <MessageSquare className="w-3.5 h-3.5" /> Chat
                    </button>
                    <button
                        onClick={onCall}
                        className="flex-1 bg-[#0D9488] hover:bg-teal-600 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-teal-900/20 transition-all"
                    >
                        <Phone className="w-3.5 h-3.5" /> Call
                    </button>
                </div>
            </div>

            {/* Background Decoration */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
        </div>
    );
}
