"use client";

/**
 * StatusBadge Component
 * Consistent status indicators for admin tables
 */
export default function StatusBadge({
    status,
    variant = "default",
    className = ""
}) {
    const getStatusStyle = () => {
        const statusLower = status?.toLowerCase();

        // Common status mappings
        const statusStyles = {
            // General
            'active': 'bg-green-500/10 text-green-400 border-green-500/20',
            'online': 'bg-green-500/10 text-green-400 border-green-500/20',
            'available': 'bg-green-500/10 text-green-400 border-green-500/20',
            'delivered': 'bg-green-500/10 text-green-400 border-green-500/20',

            // In progress
            'in transit': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
            'on route': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
            'on job': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
            'busy': 'bg-orange-500/10 text-orange-400 border-orange-500/20',

            // Pending/Warning
            'pending': 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
            'maintenance': 'bg-orange-500/10 text-orange-400 border-orange-500/20',

            // Error/Disabled
            'exception': 'bg-red-500/10 text-red-400 border-red-500/20',
            'suspended': 'bg-red-500/10 text-red-400 border-red-500/20',
            'offline': 'bg-gray-500/10 text-gray-400 border-gray-500/20',

            // Roles
            'admin': 'bg-[#b3a2f2]/10 text-[#b3a2f2] border-[#b3a2f2]/20',
            'driver': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
            'manager': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
            'customer': 'bg-gray-500/10 text-gray-400 border-gray-500/20',
        };

        return statusStyles[statusLower] || 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    };

    return (
        <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${getStatusStyle()} ${className}`}>
            {status}
        </span>
    );
}
