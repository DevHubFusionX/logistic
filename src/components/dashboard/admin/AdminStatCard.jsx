"use client";

/**
 * AdminStatCard Component
 * Dark-themed stat card for admin dashboard
 */
export default function AdminStatCard({
    label,
    value,
    change,
    icon: Icon,
    className = ""
}) {
    return (
        <div className={`bg-[#141417] border border-white/5 rounded-[24px] p-5 flex items-center justify-between hover:border-[#b3a2f2]/30 transition-all group ${className}`}>
            <div>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">{label}</p>
                <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-[#b3a2f2] transition-colors">{value}</h3>
            </div>
            <div className="flex flex-col items-end gap-1">
                {Icon && (
                    <span className="text-xl text-gray-400 bg-white/5 p-2 rounded-lg">
                        <Icon size={20} />
                    </span>
                )}
                {change && (
                    <span className="text-[10px] font-medium text-[#b3a2f2]">{change}</span>
                )}
            </div>
        </div>
    );
}
