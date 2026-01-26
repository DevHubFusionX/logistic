"use client";

import { ArrowRight, MoreVertical } from "lucide-react";

/**
 * ShipmentHistoryTable Component
 * Displays a table of recent shipment history
 */
export default function ShipmentHistoryTable({
    history = [],
    onViewAll,
    className = ""
}) {
    // Default history data
    const defaultHistory = [
        { id: "EN-56390NH", dims: "323x278 mm", weight: "2kg", route: "Brussels - Germany", date: "4 Sep, 2023, 19:00", customer: "Georgina Ball", status: "Complete" },
        { id: "EN-56391NH", dims: "200x150 mm", weight: "1.5kg", route: "London - Paris", date: "5 Sep, 2023, 10:00", customer: "John Doe", status: "Processing" },
        { id: "EN-56392NH", dims: "400x400 mm", weight: "5kg", route: "Madrid - Barcelona", date: "6 Sep, 2023, 14:30", customer: "Jane Smith", status: "In Transit" },
    ];

    const items = history.length > 0 ? history : defaultHistory;

    const getStatusColor = (status) => {
        switch (status) {
            case 'Complete': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'Processing': return 'bg-slate-50 text-slate-500 border-slate-200';
            case 'In Transit': return 'bg-orange-50 text-orange-600 border-orange-100';
            default: return 'bg-slate-50 text-slate-500 border-slate-200';
        }
    };

    return (
        <div className={`bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 ${className}`}>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold text-[#1E3A8A] uppercase tracking-wider">
                    Recent History
                </h3>
                <button
                    onClick={onViewAll}
                    className="text-[10px] font-bold text-slate-400 flex items-center gap-1 hover:text-[#0D9488]"
                >
                    View Full History <ArrowRight className="w-3 h-3" />
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                    <thead>
                        <tr className="border-b border-slate-100">
                            <th className="text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider pb-3 pl-2">ID</th>
                            <th className="text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider pb-3">Route</th>
                            <th className="text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider pb-3">Date</th>
                            <th className="text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider pb-3">Customer</th>
                            <th className="text-left text-[10px] font-bold text-slate-400 uppercase tracking-wider pb-3">Status</th>
                            <th className="pb-3"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, i) => (
                            <tr key={i} className="group hover:bg-[#F8FAFC]">
                                <td className="py-2.5 pl-2 text-xs font-bold text-[#1E3A8A]">{item.id}</td>
                                <td className="py-2.5 text-xs font-medium text-slate-600">{item.route}</td>
                                <td className="py-2.5 text-xs font-medium text-slate-500">{item.date}</td>
                                <td className="py-2.5 text-xs font-bold text-[#1E3A8A]">{item.customer}</td>
                                <td className="py-2.5">
                                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded border ${getStatusColor(item.status)}`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="py-2.5 text-right pr-2">
                                    <button className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-[#1E3A8A]">
                                        <MoreVertical className="w-3.5 h-3.5" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
