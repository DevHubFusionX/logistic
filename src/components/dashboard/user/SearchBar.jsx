"use client";

import { Search } from "lucide-react";

/**
 * SearchBar Component
 * Reusable search input with icon
 */
export default function SearchBar({
    placeholder = "Search...",
    value,
    onChange,
    className = ""
}) {
    return (
        <div className={`relative ${className}`}>
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(e) => onChange?.(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-2xl pl-12 pr-4 py-4 text-sm font-bold text-slate-700 shadow-sm focus:border-[#1E3A8A] focus:ring-1 focus:ring-[#1E3A8A] outline-none transition-all placeholder:text-slate-400"
            />
        </div>
    );
}
