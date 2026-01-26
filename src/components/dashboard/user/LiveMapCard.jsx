"use client";

import { Truck } from "lucide-react";

/**
 * LiveMapCard Component
 * Displays a live tracking map with route visualization
 */
export default function LiveMapCard({
    currentLocation = "Glasgow, UK",
    isUpdating = true,
    className = ""
}) {
    return (
        <div className={`bg-white rounded-2xl p-4 shadow-sm border border-slate-200/60 flex flex-col h-full ${className}`}>
            <div className="flex justify-between items-center mb-3">
                <h3 className="text-sm font-bold text-[#1E3A8A] uppercase tracking-wider">
                    Live Map
                </h3>
                <div className="flex gap-2">
                    {isUpdating && (
                        <>
                            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                            <span className="text-[10px] font-bold text-slate-400">Updating</span>
                        </>
                    )}
                </div>
            </div>

            <div className="flex-1 bg-slate-100 rounded-xl relative overflow-hidden group border border-slate-200 min-h-[200px]">
                {/* Map Grid Pattern */}
                <div
                    className="absolute inset-0 bg-slate-100"
                    style={{
                        backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)',
                        backgroundSize: '20px 20px'
                    }}
                ></div>

                {/* Route Path */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <path
                        d="M 50 200 Q 150 100 300 150"
                        fill="none"
                        stroke="#CBD5E1"
                        strokeWidth="4"
                        strokeLinecap="round"
                    />
                    <path
                        d="M 50 200 Q 150 100 230 120"
                        fill="none"
                        stroke="#0D9488"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray="6 4"
                    />
                </svg>

                {/* Origin Pin */}
                <div className="absolute top-[180px] left-[40px] w-3 h-3 bg-[#1E3A8A] rounded-full ring-4 ring-white shadow-md"></div>

                {/* Current Location Pin */}
                <div className="absolute top-[110px] left-[220px] transform -translate-x-1/2 -translate-y-1/2">
                    <div className="relative">
                        <div className="w-8 h-8 bg-[#0D9488] rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white animate-bounce-slow">
                            <Truck className="w-4 h-4" />
                        </div>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-[#1E3A8A] text-white text-[9px] font-bold py-1 px-2 rounded-md whitespace-nowrap">
                            {currentLocation}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
