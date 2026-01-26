"use client";

/**
 * KPICard Component
 * Displays a key performance indicator with trend
 */
export default function KPICard({
    label,
    value,
    trend,
    trendUp = false,
    isWarning = false,
    icon: Icon,
    className = ""
}) {
    return (
        <div className={`bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:border-[#0D9488]/30 transition-all group ${className}`}>
            <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-slate-50 rounded-lg text-[#1E3A8A] group-hover:bg-[#1E3A8A] group-hover:text-white transition-colors">
                    {Icon && <Icon className="w-5 h-5" />}
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-md ${isWarning
                        ? 'bg-red-50 text-red-600'
                        : trendUp
                            ? 'bg-emerald-50 text-emerald-600'
                            : 'bg-slate-100 text-slate-600'
                    }`}>
                    {trend}
                </span>
            </div>
            <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {label}
                </p>
                <h3 className="text-2xl font-bold text-[#1E3A8A]">{value}</h3>
            </div>
        </div>
    );
}
