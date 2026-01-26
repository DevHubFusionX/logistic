"use client";

import { useState, useEffect, useCallback } from "react";
import {
    TrendingUp,
    DollarSign,
    PieChart,
    Activity,
    ArrowUpRight,
    ArrowDownRight,
    CreditCard,
    Wallet,
    Calendar,
    Package,
    Users,
    Truck,
    AlertTriangle,
    CheckCircle,
    Loader2,
    BarChart3
} from "lucide-react";
import { analyticsService } from "@/services";
import { formatCurrency, formatNumber } from "@/utils/formatting";

export default function AdminAnalyticsPage() {
    const [timeRange, setTimeRange] = useState('month');
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState({
        summary: null,
        margin: null,
        shipments: null,
        performance: null,
        customers: null,
        fleet: null,
        errors: null,
        expenses: null,
        regional: [],
        revenueDetails: {
            weekly: 0,
            monthly: 0,
            thisMonth: 0,
            thisYear: 0
        }
    });

    const fetchAnalyticsData = useCallback(async () => {
        try {
            setLoading(true);
            const range = timeRange.toLowerCase();
            const now = new Date();

            // Calculate ranges for comparative stats
            const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
            const lastMonth = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
            const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
            const startOfYear = new Date(now.getFullYear(), 0, 1).toISOString();

            const [
                summary,
                margin,
                shipments,
                performance,
                customers,
                fleet,
                errors,
                expenses,
                regional,
                weeklyRev,
                monthlyRev,
                thisMonthRev,
                thisYearRev
            ] = await Promise.all([
                analyticsService.getDashboardSummary(),
                analyticsService.getProfitMargin(range),
                analyticsService.getShipmentStats(range),
                analyticsService.getDeliveryPerformance(),
                analyticsService.getCustomerMetrics(range),
                analyticsService.getFleetUtilization(),
                analyticsService.getErrorSummary(range),
                analyticsService.getExpenses(range),
                analyticsService.getRegionalPerformance(),
                analyticsService.getRevenue({ startDate: lastWeek }),
                analyticsService.getRevenue({ startDate: lastMonth }),
                analyticsService.getRevenue({ startDate: startOfMonth }),
                analyticsService.getRevenue({ startDate: startOfYear })
            ]);

            setData({
                summary,
                margin,
                shipments,
                performance,
                customers,
                fleet,
                errors,
                expenses,
                regional,
                revenueDetails: {
                    weekly: weeklyRev.total || 0,
                    monthly: monthlyRev.total || 0,
                    thisMonth: thisMonthRev.total || 0,
                    thisYear: thisYearRev.total || 0
                }
            });
        } catch (err) {
            console.error("Failed to fetch analytics data:", err);
        } finally {
            setLoading(false);
        }
    }, [timeRange]);

    useEffect(() => {
        fetchAnalyticsData();
    }, [fetchAnalyticsData]);

    const kpiCards = [
        {
            id: 'admins',
            label: 'Total Admin',
            value: data.summary?.admins || 0,
            icon: <Users size={20} />,
            color: 'from-blue-500/20 to-blue-600/5',
            accent: 'text-blue-400'
        },
        {
            id: 'users',
            label: 'Total Users',
            value: data.summary?.users || 0,
            icon: <Users size={20} />,
            color: 'from-emerald-500/20 to-emerald-600/5',
            accent: 'text-emerald-400'
        },
        {
            id: 'packages',
            label: 'Total Product',
            value: data.summary?.shipments?.total || 0,
            icon: <Package size={20} />,
            color: 'from-purple-500/20 to-purple-600/5',
            accent: 'text-purple-400'
        },
        {
            id: 'pending',
            label: 'Total Pending Order',
            value: data.summary?.shipments?.pending || 0,
            icon: <Activity size={20} />,
            color: 'from-amber-500/20 to-amber-600/5',
            accent: 'text-amber-400'
        },
        {
            id: 'week_earning',
            label: 'Last Week Earning',
            value: formatCurrency(data.revenueDetails.weekly),
            icon: <DollarSign size={20} />,
            color: 'from-indigo-500/20 to-indigo-600/5',
            accent: 'text-indigo-400'
        },
        {
            id: 'month_earning_last',
            label: 'Last Month Earning',
            value: formatCurrency(data.revenueDetails.monthly),
            icon: <DollarSign size={20} />,
            color: 'from-cyan-500/20 to-cyan-600/5',
            accent: 'text-cyan-400'
        },
        {
            id: 'vendors',
            label: 'Total Vendors',
            value: data.summary?.drivers?.total || 0,
            icon: <Truck size={20} />,
            color: 'from-rose-500/20 to-rose-600/5',
            accent: 'text-rose-400'
        },
        {
            id: 'blogs',
            label: 'Total Blogs',
            value: 0,
            icon: <PieChart size={20} />,
            color: 'from-orange-500/20 to-orange-600/5',
            accent: 'text-orange-400'
        },
        {
            id: 'completed',
            label: 'Total Completed Order',
            value: data.summary?.shipments?.delivered || 0,
            icon: <CheckCircle size={20} />,
            color: 'from-blue-500/20 to-blue-600/5',
            accent: 'text-blue-400'
        },
        {
            id: 'sold_amount',
            label: 'Total Sold Amount',
            value: formatCurrency(data.summary?.revenue || 0),
            icon: <DollarSign size={20} />,
            color: 'from-emerald-500/20 to-emerald-600/5',
            accent: 'text-emerald-400'
        },
        {
            id: 'month_earning_this',
            label: 'This Month Earning',
            value: formatCurrency(data.revenueDetails.thisMonth),
            icon: <DollarSign size={20} />,
            color: 'from-purple-500/20 to-purple-600/5',
            accent: 'text-purple-400'
        },
        {
            id: 'year_earning_this',
            label: 'This Year Earning',
            value: formatCurrency(data.revenueDetails.thisYear),
            icon: <DollarSign size={20} />,
            color: 'from-amber-500/20 to-amber-600/5',
            accent: 'text-amber-400'
        }
    ];

    if (loading && !data.summary) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <Loader2 className="w-8 h-8 animate-spin text-[#b3a2f2]" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">System Analytics</h1>
                    <p className="text-gray-500 text-sm mt-1">Comprehensive overview of platform performance and financial health</p>
                </div>
                <div className="flex bg-[#141417] border border-white/5 rounded-xl p-1 shadow-2xl">
                    {['week', 'month', 'year'].map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all capitalize ${timeRange === range
                                ? 'bg-[#b3a2f2] text-[#0a0a0c] shadow-lg'
                                : 'text-gray-500 hover:text-white'
                                }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* 12 KPI Cards Grid (Original Dashboard Style) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
                {kpiCards.map((kpi) => (
                    <div
                        key={kpi.id}
                        className={`bg-[#141417] border border-white/5 rounded-[32px] p-6 relative overflow-hidden group hover:border-white/10 transition-all duration-500 hover:translate-y-[-4px] hover:shadow-2xl`}
                    >
                        {/* Background Gradient Detail */}
                        <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${kpi.color} rounded-full blur-3xl -mr-16 -mt-16 opacity-30 group-hover:opacity-50 transition-opacity`}></div>

                        <div className="relative z-10 flex justify-between items-start mb-4">
                            <div className={`w-10 h-10 rounded-2xl bg-[#0a0a0c] border border-white/5 flex items-center justify-center ${kpi.accent} group-hover:scale-110 transition-transform duration-500`}>
                                {kpi.icon}
                            </div>
                        </div>

                        <div className="relative z-10 space-y-1">
                            <h3 className="text-2xl font-bold text-white tracking-tighter">{kpi.value}</h3>
                            <p className="text-gray-500 text-[10px] font-bold uppercase tracking-wider">{kpi.label}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Regional Performance & Secondary Analysis */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-[#141417] border border-white/5 rounded-[32px] p-8">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-white">Regional Performance</h3>
                            <p className="text-gray-500 text-xs mt-1">Growth distribution across major logistics hubs</p>
                        </div>
                        <BarChart3 className="text-gray-600" size={20} />
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/5 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                                    <th className="pb-4 pl-4">Hub Location</th>
                                    <th className="pb-4">Active Customers</th>
                                    <th className="pb-4">Net Revenue</th>
                                    <th className="pb-4">Growth %</th>
                                    <th className="pb-4 pr-4">Performance</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {(data.regional || []).map((row, i) => (
                                    <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                                        <td className="py-5 pl-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full bg-[#b3a2f2] animate-pulse"></div>
                                                <span className="font-medium text-gray-200">{row.region}</span>
                                            </div>
                                        </td>
                                        <td className="py-5 text-gray-400 font-mono text-xs">{formatNumber(row.shipments || 0)}</td>
                                        <td className="py-5 font-bold text-white">{formatCurrency(row.revenue || 0)}</td>
                                        <td className="py-5">
                                            <span className="flex items-center gap-1 text-green-400 text-xs font-bold">
                                                <ArrowUpRight size={14} /> {row.growthRate}%
                                            </span>
                                        </td>
                                        <td className="py-5 pr-4">
                                            <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden max-w-[80px]">
                                                <div className={`h-full bg-[#b3a2f2] rounded-full transition-all duration-1000`} style={{ width: `${Math.min(row.growthRate * 5, 100)}%` }}></div>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Expense Trend & Breakdown */}
                <div className="bg-[#141417] border border-white/5 rounded-[32px] p-8 flex flex-col">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="text-xl font-bold text-white">Expense Breakdown</h3>
                        <PieChart className="text-[#b3a2f2]" size={20} />
                    </div>

                    <div className="flex-1 space-y-6">
                        {(data.expenses?.categories || []).map((cat, i) => (
                            <div key={i} className="space-y-2 group">
                                <div className="flex justify-between items-end">
                                    <div>
                                        <p className="text-gray-200 text-sm font-bold">{cat.name}</p>
                                        <p className="text-gray-500 text-[10px]">{formatCurrency(cat.amount)}</p>
                                    </div>
                                    <span className="text-[#b3a2f2] font-bold text-xs">{cat.percentage}%</span>
                                </div>
                                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-[#b3a2f2] to-[#8a76e5] rounded-full group-hover:brightness-125 transition-all duration-1000"
                                        style={{ width: `${cat.percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/5">
                        <div className="bg-gradient-to-br from-[#b3a2f2]/10 to-transparent p-4 rounded-2xl border border-[#b3a2f2]/10">
                            <p className="text-gray-500 text-[10px] font-bold uppercase mb-1">Estimated Savings</p>
                            <h4 className="text-lg font-bold text-white">$12,450.00</h4>
                            <p className="text-green-400 text-[10px] mt-1 flex items-center gap-1">
                                <TrendingUp size={12} /> Optimization identified
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
