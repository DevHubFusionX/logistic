"use client";

import { useState, useEffect, useCallback } from "react";
import { Users, Truck, CircleDot, FileText, Search, MoreHorizontal } from "lucide-react";
import { api } from "@/services/api";

export default function AdminUsersPage() {
    const [selectedRole, setSelectedRole] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [users, setUsers] = useState([]);
    const [totalUsers, setTotalUsers] = useState(0);
    const [stats, setStats] = useState([
        { label: 'Total Users', value: '0', change: '+0%', icon: Users },
        { label: 'Active Drivers', value: '0', change: '+0%', icon: Truck },
        { label: 'Online Now', value: '0', change: '+0%', icon: CircleDot },
        { label: 'New Registrations', value: '0', change: '+0%', icon: FileText }
    ]);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            let endpoint = `/api/users?page=${page}&limit=10`;
            if (selectedRole !== 'All') {
                endpoint += `&role=${selectedRole.toLowerCase()}`;
            }
            if (searchQuery) {
                endpoint += `&search=${encodeURIComponent(searchQuery)}`;
            }

            const data = await api.get(endpoint);
            setUsers(data.users || []);
            setTotalUsers(data.total || 0);

            // Update stats based on the response if needed, 
            // for now let's just use the total from the first page for the "Total Users" stat
            if (page === 1 && selectedRole === 'All' && !searchQuery) {
                setStats(prev => prev.map(s =>
                    s.label === 'Total Users' ? { ...s, value: data.total.toString() } : s
                ));
            }
        } catch (err) {
            setError(err.message || "Failed to fetch users");
            console.error("Fetch users error:", err);
        } finally {
            setLoading(false);
        }
    }, [page, selectedRole, searchQuery]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const getRoleStyle = (role) => {
        switch (role?.toLowerCase()) {
            case 'admin': return 'bg-[#b3a2f2]/10 text-[#b3a2f2] border border-[#b3a2f2]/20';
            case 'driver': return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
            case 'manager': return 'bg-orange-500/10 text-orange-400 border border-orange-500/20';
            case 'user': return 'bg-green-500/10 text-green-400 border border-green-500/20';
            default: return 'bg-gray-500/10 text-gray-400 border border-gray-500/20';
        }
    };

    const getStatusIndicator = (status) => {
        // Since backend doesn't seem to provide 'status' in profiles yet, we'll default to offline
        // or potentially derive it later.
        switch (status) {
            case 'Online': return 'bg-green-500';
            case 'Offline': return 'bg-gray-500';
            default: return 'bg-gray-500';
        }
    };

    const formatRole = (role) => {
        if (!role) return 'N/A';
        return role.charAt(0).toUpperCase() + role.slice(1);
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">User Directory</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage platform access and personnel</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-5 py-2.5 bg-[#141417] text-white border border-white/10 rounded-xl text-xs font-medium hover:bg-white/5 transition-all">
                        Export List
                    </button>
                    <button className="px-5 py-2.5 bg-[#b3a2f2] text-[#0a0a0c] rounded-xl text-xs font-bold hover:bg-[#9f8ce0] transition-all shadow-[0_0_20px_rgba(179,162,242,0.3)]">
                        + Invite User
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div key={i} className="bg-[#141417] border border-white/5 rounded-[24px] p-5 flex items-center justify-between hover:border-[#b3a2f2]/30 transition-all">
                            <div>
                                <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <span className={`text-xl ${i === 2 ? 'text-green-500' : 'text-gray-400'}`}>
                                    <Icon size={24} />
                                </span>
                                <span className="text-[10px] font-medium text-[#b3a2f2]">{stat.change}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Main Content */}
            <div className="bg-[#141417] border border-white/5 rounded-[32px] overflow-hidden">
                {/* Filters & Toolbar */}
                <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar w-full sm:w-auto">
                        {['All', 'Admin', 'Driver', 'User'].map(role => (
                            <button
                                key={role}
                                onClick={() => {
                                    setSelectedRole(role);
                                    setPage(1);
                                }}
                                className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${selectedRole === role
                                    ? 'bg-[#b3a2f2] text-[#0a0a0c]'
                                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {role}
                            </button>
                        ))}
                    </div>

                    <div className="relative group w-full sm:w-auto">
                        <input
                            type="text"
                            placeholder="Find a user..."
                            value={searchQuery}
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setPage(1);
                            }}
                            className="bg-[#0a0a0c] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs text-white focus:border-[#b3a2f2]/50 focus:ring-1 focus:ring-[#b3a2f2]/50 outline-none w-full sm:w-64 transition-all"
                        />
                        <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-[#b3a2f2] transition-colors" />
                    </div>
                </div>

                {/* Users Table */}
                <div className="overflow-x-auto min-h-[400px] relative">
                    {loading && (
                        <div className="absolute inset-0 bg-[#0a0a0c]/50 backdrop-blur-sm z-10 flex items-center justify-center">
                            <div className="w-8 h-8 border-2 border-[#b3a2f2] border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    )}

                    {error && (
                        <div className="p-12 text-center">
                            <p className="text-red-400 text-sm">{error}</p>
                            <button
                                onClick={fetchUsers}
                                className="mt-4 text-xs text-[#b3a2f2] hover:underline"
                            >
                                Try again
                            </button>
                        </div>
                    )}

                    {!loading && !error && users.length === 0 && (
                        <div className="p-12 text-center">
                            <p className="text-gray-500 text-sm">No users found</p>
                        </div>
                    )}

                    {!error && users.length > 0 && (
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/[0.02]">
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left first:pl-8">User Profile</th>
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Role</th>
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Status</th>
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Joined</th>
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Phone</th>
                                    <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right last:pr-8">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {users.map((user, i) => (
                                    <tr key={i} className="group hover:bg-white/[0.02] transition-colors">
                                        <td className="p-5 first:pl-8">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center text-xs font-bold text-white overflow-hidden">
                                                    {user.avatar ? <img src={user.avatar} alt="" className="w-full h-full object-cover" /> : (user.firstName?.charAt(0) || user.email?.charAt(0) || '?').toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-white">{user.firstName} {user.lastName}</p>
                                                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">{user.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="p-5">
                                            <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${getRoleStyle(user.role)}`}>
                                                {formatRole(user.role)}
                                            </span>
                                        </td>
                                        <td className="p-5">
                                            <div className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${getStatusIndicator('Offline')}`}></span>
                                                <span className="text-xs text-gray-300 font-medium">Offline</span>
                                            </div>
                                        </td>
                                        <td className="p-5">
                                            <span className="text-xs text-gray-400">{formatDate(user.createdAt)}</span>
                                        </td>
                                        <td className="p-5">
                                            <span className="text-xs text-white font-bold">{user.phone || 'N/A'}</span>
                                        </td>
                                        <td className="p-5 text-right last:pr-8">
                                            <button className="text-gray-500 hover:text-white transition-colors">
                                                <MoreHorizontal size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Pagination */}
                <div className="p-6 border-t border-white/5 flex items-center justify-between">
                    <p className="text-[10px] text-gray-500">
                        Showing <span className="text-white font-bold">{Math.min((page - 1) * 10 + 1, totalUsers)} - {Math.min(page * 10, totalUsers)}</span> of <span className="text-white font-bold">{totalUsers}</span> users
                    </p>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setPage(p => Math.max(1, p - 1))}
                            disabled={page === 1 || loading}
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => setPage(p => p + 1)}
                            disabled={page * 10 >= totalUsers || loading}
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
