"use client";

/**
 * PageHeader Component
 * Consistent page header with title, description, and actions
 */
export default function PageHeader({
    title,
    description,
    actions,
    className = ""
}) {
    return (
        <div className={`flex flex-col md:flex-row md:items-center justify-between gap-4 ${className}`}>
            <div>
                <h1 className="text-3xl font-bold text-white tracking-tight">{title}</h1>
                {description && (
                    <p className="text-gray-500 text-sm mt-1">{description}</p>
                )}
            </div>
            {actions && (
                <div className="flex gap-3">
                    {actions}
                </div>
            )}
        </div>
    );
}
