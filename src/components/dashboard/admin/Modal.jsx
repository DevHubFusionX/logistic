"use client";

import { X } from "lucide-react";

/**
 * Modal Component
 * Reusable modal wrapper for admin dashboards
 */
export default function Modal({
    isOpen,
    onClose,
    title,
    subtitle,
    children,
    footer,
    maxWidth = "max-w-lg",
    className = ""
}) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className={`relative bg-[#141417] w-full ${maxWidth} rounded-[32px] border border-white/10 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-300 ${className}`}>
                {/* Header */}
                {(title || subtitle) && (
                    <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                        <div className="flex justify-between items-start">
                            <div>
                                {title && (
                                    <h2 className="text-2xl font-bold text-white">{title}</h2>
                                )}
                                {subtitle && (
                                    <p className="text-gray-500 text-sm mt-1">{subtitle}</p>
                                )}
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all"
                            >
                                <X size={20} />
                            </button>
                        </div>
                    </div>
                )}

                {/* Body */}
                <div className="p-8 overflow-y-auto no-scrollbar flex-1">
                    {children}
                </div>

                {/* Footer */}
                {footer && (
                    <div className="p-8 border-t border-white/5 bg-white/[0.02]">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
}
