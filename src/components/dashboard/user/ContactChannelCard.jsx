"use client";

/**
 * ContactChannelCard Component
 * Displays a contact method with icon and details
 */
export default function ContactChannelCard({
    title,
    description,
    availability,
    icon: Icon,
    onClick,
    className = ""
}) {
    return (
        <div
            onClick={onClick}
            className={`bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-[#0D9488] hover:shadow-md transition-all group cursor-pointer flex flex-col items-center text-center ${className}`}
        >
            <div className="w-12 h-12 bg-[#0D9488]/10 text-[#0D9488] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0D9488] group-hover:text-white transition-colors">
                {Icon && <Icon className="w-6 h-6" />}
            </div>
            <h3 className="text-sm font-bold text-[#1E3A8A] uppercase tracking-wider">{title}</h3>
            <p className="text-xs font-medium text-slate-500 mt-1">{description}</p>
            <span className="mt-4 text-[10px] font-bold text-[#0D9488] bg-[#0D9488]/5 px-3 py-1 rounded-lg uppercase tracking-wider border border-[#0D9488]/10">
                {availability}
            </span>
        </div>
    );
}
