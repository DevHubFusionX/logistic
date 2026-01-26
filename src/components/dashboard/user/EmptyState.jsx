"use client";

import { Package } from "lucide-react";

/**
 * EmptyState Component
 * Displays when no items are found
 */
export default function EmptyState({
    icon: Icon = Package,
    title = "No items found",
    description = "Try adjusting your filters or create a new item.",
    actionLabel = "Create New",
    onAction,
    className = ""
}) {
    return (
        <div className={`text-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 ${className}`}>
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-slate-300 mx-auto mb-4 shadow-sm">
                <Icon className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
            <p className="text-sm text-slate-500 mb-6">{description}</p>
            {onAction && (
                <button
                    onClick={onAction}
                    className="text-[#0D9488] font-bold text-sm hover:underline"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
}
