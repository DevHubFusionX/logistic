"use client";

import { Package, MapPin, FileText } from "lucide-react";

/**
 * ShipmentCard Component
 * Displays a single shipment item with details and actions
 */
export default function ShipmentCard({
    shipment,
    onViewDetail,
    onEdit,
    className = ""
}) {
    const {
        id,
        origin,
        destination,
        status,
        currentLoc,
        date,
        price,
        progress,
        type
    } = shipment;

    const getStatusColor = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'In Transit': return 'bg-blue-50 text-blue-600 border-blue-100';
            case 'Pending': return 'bg-orange-50 text-orange-600 border-orange-100';
            default: return 'bg-slate-50 text-slate-500 border-slate-200';
        }
    };

    const getIconColor = (status) => {
        switch (status) {
            case 'Delivered': return 'bg-emerald-50 text-emerald-600';
            case 'Pending': return 'bg-orange-50 text-orange-600';
            default: return 'bg-blue-50 text-blue-600';
        }
    };

    return (
        <div className={`bg-white rounded-xl border border-slate-200 p-5 hover:border-[#0D9488]/50 hover:shadow-md transition-all group ${className}`}>
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">

                {/* Icon & ID */}
                <div className="flex items-center gap-4 min-w-[200px]">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getIconColor(status)}`}>
                        <Package className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-base font-bold text-[#1E3A8A]">{id}</h3>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getStatusColor(status)}`}>
                                {status}
                            </span>
                        </div>
                        <p className="text-xs text-slate-500 font-medium">{type}</p>
                    </div>
                </div>

                {/* Route */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 lg:px-6 lg:border-l lg:border-r border-slate-100">
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                            <MapPin className="w-3 h-3" /> Origin
                        </div>
                        <p className="text-sm font-bold text-slate-700">{origin}</p>
                        <p className="text-xs text-slate-400">{date}</p>
                    </div>
                    <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                            <MapPin className="w-3 h-3" /> Destination
                        </div>
                        <p className="text-sm font-bold text-slate-700">{destination}</p>
                        <p className="text-xs text-slate-400">Est. 2 days</p>
                    </div>
                </div>

                {/* Progress */}
                <div className="w-full lg:w-48 space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-500">Progress</span>
                        <span className="text-[#0D9488]">{progress}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full rounded-full ${status === 'Delivered' ? 'bg-emerald-500' : 'bg-[#0D9488]'}`}
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium truncate">
                        Loc: <span className="text-slate-600">{currentLoc}</span>
                    </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 w-full lg:w-auto mt-4 lg:mt-0 pt-4 lg:pt-0 border-t lg:border-0 border-slate-100">
                    <span className="text-base font-bold text-[#1E3A8A] mr-auto lg:mr-4">{price}</span>

                    <button
                        onClick={() => onViewDetail?.(shipment)}
                        className="p-2 text-slate-400 hover:text-[#1E3A8A] hover:bg-slate-50 rounded-lg transition-colors"
                    >
                        <FileText className="w-5 h-5" />
                    </button>
                    <button
                        onClick={() => onEdit?.(shipment)}
                        className="px-4 py-2 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-lg hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-all"
                    >
                        Edit
                    </button>
                </div>

            </div>
        </div>
    );
}
