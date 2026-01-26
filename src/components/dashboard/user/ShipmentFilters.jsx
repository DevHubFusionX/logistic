"use client";

/**
 * ShipmentFilters Component
 * Tab-based filter buttons for shipment list
 */
export default function ShipmentFilters({
    filter = "all",
    onFilterChange,
    tabs = ['All', 'In Transit', 'Pending', 'Delivered'],
    className = ""
}) {
    return (
        <div className={`flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200 w-fit ${className}`}>
            {tabs.map((tab) => (
                <button
                    key={tab}
                    onClick={() => onFilterChange?.(tab.toLowerCase())}
                    className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${filter === tab.toLowerCase()
                            ? 'bg-[#1E3A8A] text-white shadow-md'
                            : 'text-slate-500 hover:text-[#1E3A8A] hover:bg-slate-50'
                        }`}
                >
                    {tab}
                </button>
            ))}
        </div>
    );
}
