"use client";

/**
 * Pagination Component
 * Dark-themed pagination for admin tables
 */
export default function Pagination({
    currentPage = 1,
    totalItems = 0,
    itemsPerPage = 10,
    onPageChange,
    className = ""
}) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    const canGoPrev = currentPage > 1;
    const canGoNext = currentPage < totalPages;

    return (
        <div className={`p-6 border-t border-white/5 flex items-center justify-between ${className}`}>
            <p className="text-[10px] text-gray-500">
                Showing <span className="text-white font-bold">{startItem}-{endItem}</span> of{" "}
                <span className="text-white font-bold">{totalItems.toLocaleString()}</span> items
            </p>
            <div className="flex gap-2">
                <button
                    onClick={() => onPageChange?.(currentPage - 1)}
                    disabled={!canGoPrev}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Previous
                </button>
                <button
                    onClick={() => onPageChange?.(currentPage + 1)}
                    disabled={!canGoNext}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next
                </button>
            </div>
        </div>
    );
}
