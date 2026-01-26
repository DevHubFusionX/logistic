"use client";

import { Search } from "lucide-react";

/**
 * FilterToolbar Component
 * Tab filters and search for admin tables
 */
export default function FilterToolbar({
    filters = [],
    activeFilter = "All",
    onFilterChange,
    searchPlaceholder = "Search...",
    searchValue = "",
    onSearchChange,
    className = ""
}) {
    return (
        <div className={`p-6 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}>
            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
                {filters.map(filter => (
                    <button
                        key={filter}
                        onClick={() => onFilterChange?.(filter)}
                        className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${activeFilter === filter
                                ? 'bg-[#b3a2f2] text-[#0a0a0c]'
                                : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                            }`}
                    >
                        {filter}
                    </button>
                ))}
            </div>

            {/* Search Input */}
            <div className="relative group">
                <input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={searchValue}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    className="bg-[#0a0a0c] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:border-[#b3a2f2]/50 focus:ring-1 focus:ring-[#b3a2f2]/50 outline-none w-full sm:w-64 transition-all"
                />
                <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-[#b3a2f2] transition-colors" />
            </div>
        </div>
    );
}
