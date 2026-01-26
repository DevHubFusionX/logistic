"use client";

import { Box, Truck, MapPin } from "lucide-react";

/**
 * TimelineCard Component
 * Displays shipment timeline with origin, current location, and destination
 */
export default function TimelineCard({
    timeline = [],
    estimatedArrival = null,
    className = ""
}) {
    // Default timeline if not provided
    const defaultTimeline = [
        {
            type: "origin",
            label: "Origin",
            location: "Edinburgh, England",
            date: "Sep 09",
            time: "19:00 PM",
            completed: true
        },
        {
            type: "current",
            label: "Current Location",
            location: "Glasgow, England",
            date: "Sep 10",
            time: "07:00 AM",
            isCurrent: true
        },
        {
            type: "destination",
            label: "Destination",
            location: "Newcastle upon Tyne",
            date: "Sep 13",
            time: "Est 07:00",
            isPending: true
        }
    ];

    const items = timeline.length > 0 ? timeline : defaultTimeline;

    const getIcon = (type) => {
        switch (type) {
            case 'origin': return Box;
            case 'current': return Truck;
            case 'destination': return MapPin;
            default: return Box;
        }
    };

    return (
        <div className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 ${className}`}>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold text-[#1E3A8A] uppercase tracking-wider">
                    Shipment Timeline
                </h3>
                {estimatedArrival && (
                    <p className="text-xs font-medium text-slate-400">
                        Est. Arrival: <span className="text-[#1E3A8A] font-bold">{estimatedArrival}</span>
                    </p>
                )}
            </div>

            <div className="relative pl-2">
                {/* Timeline Connector */}
                <div className="absolute left-[19px] top-3 bottom-3 w-0.5 bg-slate-100"></div>

                {/* Timeline Items */}
                <div className="space-y-6">
                    {items.map((item, index) => {
                        const Icon = getIcon(item.type);
                        const isCompleted = item.completed;
                        const isCurrent = item.isCurrent;
                        const isPending = item.isPending;

                        return (
                            <div
                                key={index}
                                className={`relative flex gap-4 ${isCompleted ? 'opacity-60 grayscale hover:grayscale-0' : ''} transition-all`}
                            >
                                {/* Icon Circle */}
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 relative z-10 ${isCurrent
                                        ? 'bg-[#F59E0B] shadow-lg shadow-orange-200 border-4 border-white'
                                        : isPending
                                            ? 'bg-white border-2 border-slate-200 border-dashed text-slate-300'
                                            : 'bg-[#1E3A8A] border-4 border-white shadow-sm'
                                    }`}>
                                    <Icon className={`w-4 h-4 ${isCurrent ? 'animate-pulse text-white' : isPending ? '' : 'text-white'}`} />
                                </div>

                                {/* Content */}
                                <div className={`flex-1 p-3 rounded-xl flex justify-between items-center relative overflow-hidden ${isCurrent
                                        ? 'bg-white border border-[#F59E0B]/30 shadow-sm'
                                        : isPending
                                            ? 'bg-slate-50/50 border border-dashed border-slate-200'
                                            : 'bg-slate-50 border border-slate-100'
                                    }`}>
                                    {isCurrent && (
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F59E0B]"></div>
                                    )}
                                    <div>
                                        <p className={`text-[10px] font-bold uppercase ${isCurrent ? 'text-[#F59E0B] flex items-center gap-1' : 'text-slate-400'
                                            }`}>
                                            {item.label}
                                            {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-ping"></span>}
                                        </p>
                                        <p className={`text-sm font-bold ${isPending ? 'text-slate-400' : 'text-[#1E3A8A]'}`}>
                                            {item.location}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className={`text-xs font-bold ${isCurrent ? 'text-slate-900' : isPending ? 'text-slate-400' : 'text-slate-500'}`}>
                                            {item.date}
                                        </p>
                                        <p className={`text-[10px] ${isPending ? 'text-slate-400' : 'text-slate-400'}`}>
                                            {item.time}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
