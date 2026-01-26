"use client";

/**
 * DataTable Component
 * Reusable dark-themed data table for admin dashboards
 */
export default function DataTable({
    columns = [],
    data = [],
    renderRow,
    emptyMessage = "No data found",
    className = ""
}) {
    return (
        <div className={`overflow-x-auto ${className}`}>
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-white/[0.02]">
                        {columns.map((col, i) => (
                            <th
                                key={i}
                                className={`p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left ${i === 0 ? 'first:pl-8' : ''
                                    } ${i === columns.length - 1 ? 'last:pr-8 text-right' : ''}`}
                            >
                                {col.label}
                                {col.sortable && ' ⇅'}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                    {data.length === 0 ? (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="p-12 text-center text-gray-500 text-sm"
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        data.map((item, index) => renderRow(item, index))
                    )}
                </tbody>
            </table>
        </div>
    );
}
