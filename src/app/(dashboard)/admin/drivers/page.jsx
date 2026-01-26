"use client";

import { useState, useEffect, useCallback } from "react";
import { Truck, MapPin, Star, MoreHorizontal, Search, UserPlus, Filter, X, Shield, Mail, Phone, Calendar, RefreshCcw } from "lucide-react";
import { api } from "@/services/api";

export default function AdminDriversPage() {
    const [selectedStatus, setSelectedStatus] = useState('All');
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [drivers, setDrivers] = useState([]);
    const [totalDrivers, setTotalDrivers] = useState(0);
    const [users, setUsers] = useState([]);
    const [vehicles, setVehicles] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [newDriver, setNewDriver] = useState({
        userId: "",
        licenseNumber: "",
        licenseExpiry: "",
        vehicleId: ""
    });
    const [stats, setStats] = useState([
        { label: 'Total Drivers', value: '0', change: '+0%', icon: Truck },
        { label: 'Active on Route', value: '0', change: '+0%', icon: MapPin },
        { label: 'Available', value: '0', change: '+0%', icon: UserPlus },
        { label: 'In Maintenance', value: '0', change: '+0%', icon: Filter }
    ]);

    const fetchStats = useCallback(async () => {
        try {
            const data = await api.get('/api/drivers/stats');
            setStats([
                { label: 'Total Drivers', value: data.total.toString(), change: '+0%', icon: Truck },
                { label: 'Active on Route', value: data.onDelivery.toString(), change: '+0%', icon: MapPin },
                { label: 'Available', value: data.active.toString(), change: '+0%', icon: UserPlus },
                { label: 'Suspended', value: data.suspended.toString(), change: '+0%', icon: Filter }
            ]);
        } catch (err) {
            console.error("Failed to fetch driver stats:", err);
        }
    }, []);

    const fetchDrivers = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            let endpoint = `/api/drivers?page=${page}&limit=10`;
            if (selectedStatus !== 'All') {
                const statusMap = {
                    'On Route': 'on_delivery',
                    'Available': 'active',
                    'Maintenance': 'maintenance',
                    'Suspended': 'suspended'
                };
                endpoint += `&status=${statusMap[selectedStatus] || selectedStatus.toLowerCase()}`;
            }
            if (searchQuery) {
                endpoint += `&search=${encodeURIComponent(searchQuery)}`;
            }

            const data = await api.get(endpoint);
            setDrivers(data.drivers || []);
            setTotalDrivers(data.total || 0);

            // Fetch users with role 'user' for driver registration
            const usersData = await api.get('/api/users?role=user&limit=100');
            setUsers(usersData.users || []);

            // Fetch available vehicles
            const vehiclesData = await api.get('/api/vehicles/available');
            setVehicles(vehiclesData || []);
        } catch (err) {
            setError(err.message || "Failed to fetch drivers");
            console.error("Fetch drivers error:", err);
        } finally {
            setLoading(false);
        }
    }, [page, selectedStatus, searchQuery]);

    useEffect(() => {
        fetchStats();
    }, [fetchStats]);

    useEffect(() => {
        fetchDrivers();
    }, [fetchDrivers]);

    const handleAction = async (driverId, action) => {
        try {
            await api.post(`/api/drivers/${driverId}/${action}`);
            setActiveDropdown(null);
            fetchDrivers();
            fetchStats();
        } catch (err) {
            alert(`Failed to ${action} driver: ${err.message}`);
        }
    };

    const handleRegisterDriver = async (e) => {
        e.preventDefault();
        if (!newDriver.userId || !newDriver.licenseNumber || !newDriver.licenseExpiry) {
            alert("Please fill in all required fields");
            return;
        }

        setSubmitting(true);
        try {
            await api.post('/api/drivers', newDriver);
            setIsAddModalOpen(false);
            setNewDriver({
                userId: "",
                licenseNumber: "",
                licenseExpiry: "",
                vehicleId: ""
            });
            fetchDrivers();
            fetchStats();
            alert("Driver registered successfully!");
        } catch (err) {
            console.error("Failed to register driver:", err);
            alert("Failed to register driver: " + (err.response?.data?.message || err.message));
        } finally {
            setSubmitting(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'on_delivery': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
            case 'active': return 'bg-green-500/10 text-green-400 border-green-500/20';
            case 'maintenance': return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
            case 'suspended': return 'bg-red-500/10 text-red-400 border-red-500/20';
            default: return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
        }
    };

    const formatStatus = (status) => {
        const labels = {
            'on_delivery': 'On Route',
            'active': 'Available',
            'maintenance': 'Maintenance',
            'suspended': 'Suspended',
            'inactive': 'Inactive'
        };
        return labels[status] || status;
    };

    const toggleDropdown = (id) => {
        setActiveDropdown(activeDropdown === id ? null : id);
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 min-h-screen pb-20 relative">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Fleet Management</h1>
                    <p className="text-gray-500 text-sm mt-1">Track drivers, assign routes, and monitor performance</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={() => fetchDrivers()} className="p-2.5 bg-[#141417] text-white border border-white/10 rounded-xl hover:bg-white/5 transition-all">
                        <RefreshCcw size={18} className={loading ? "animate-spin" : ""} />
                    </button>
                    <button onClick={() => window.print()} className="px-5 py-2.5 bg-[#141417] text-white border border-white/10 rounded-xl text-xs font-medium hover:bg-white/5 transition-all">
                        Download Report
                    </button>
                    <button
                        onClick={() => setIsAddModalOpen(true)}
                        className="px-5 py-2.5 bg-[#b3a2f2] text-[#0a0a0c] rounded-xl text-xs font-bold hover:bg-[#9f8ce0] transition-all shadow-[0_0_20px_rgba(179,162,242,0.3)] flex items-center gap-2"
                    >
                        <UserPlus size={16} />
                        Add Driver
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div key={i} className="bg-[#141417] border border-white/5 rounded-[24px] p-5 flex items-center justify-between hover:border-[#b3a2f2]/30 transition-all group">
                            <div>
                                <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">{stat.label}</p>
                                <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-[#b3a2f2] transition-colors">{stat.value}</h3>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                                <span className={`text-xl ${i === 3 ? 'text-orange-400' : 'text-gray-400'} bg-white/5 p-2 rounded-lg`}>
                                    <Icon size={20} />
                                </span>
                                <span className="text-[10px] font-medium text-[#b3a2f2]">{stat.change}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Main Content */}
            <div className="bg-[#141417] border border-white/5 rounded-[32px] overflow-visible">
                {/* Toolbar */}
                <div className="p-6 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 no-scrollbar">
                        {['All', 'On Route', 'Available', 'Maintenance', 'Suspended'].map(status => (
                            <button
                                key={status}
                                onClick={() => {
                                    setSelectedStatus(status);
                                    setPage(1);
                                }}
                                className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all whitespace-nowrap ${selectedStatus === status
                                    ? 'bg-[#b3a2f2] text-[#0a0a0c]'
                                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                    <div className="relative group">
                        <input
                            type="text"
                            placeholder="Search fleet by license..."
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

                {/* Table */}
                <div className="overflow-x-auto min-h-[400px] relative">
                    {loading && (
                        <div className="absolute inset-0 bg-[#0a0a0c]/50 backdrop-blur-sm z-10 flex items-center justify-center">
                            <div className="w-8 h-8 border-2 border-[#b3a2f2] border-t-transparent rounded-full animate-spin"></div>
                        </div>
                    )}

                    {error && (
                        <div className="p-12 text-center text-red-400 text-sm">
                            {error}
                            <button onClick={() => fetchDrivers()} className="ml-2 underline hover:text-[#b3a2f2]">Try again</button>
                        </div>
                    )}

                    {!loading && drivers.length === 0 && (
                        <div className="p-12 text-center text-gray-500 text-sm italic">
                            No drivers found matching current filters.
                        </div>
                    )}

                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/[0.02]">
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left first:pl-8">Driver</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Status</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Vehicle Info</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">License</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-left">Verification</th>
                                <th className="p-5 text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right last:pr-8">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {drivers.map((driver) => (
                                <tr key={driver.id} className="group hover:bg-white/[0.02] transition-colors relative">
                                    <td className="p-5 first:pl-8">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center text-xs font-bold text-gray-300 overflow-hidden">
                                                {driver.profile?.avatar_url ? <img src={driver.profile.avatar_url} alt="" className="w-full h-full object-cover" /> : (driver.profile?.first_name?.charAt(0) || "?")}
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-white">{driver.profile?.first_name} {driver.profile?.last_name}</p>
                                                <p className="text-[10px] text-gray-500 mt-0.5">{driver.profile?.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-5">
                                        <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${getStatusColor(driver.status)}`}>
                                            {formatStatus(driver.status)}
                                        </span>
                                    </td>
                                    <td className="p-5">
                                        <div className="flex items-center gap-2">
                                            <Truck size={14} className="text-gray-500" />
                                            <div>
                                                <p className="text-xs font-medium text-gray-200">{driver.vehicle ? `${driver.vehicle.year} ${driver.vehicle.make} ${driver.vehicle.model}` : "Not Assigned"}</p>
                                                <p className="text-[10px] text-gray-600 font-mono">{driver.vehicle?.license_plate || "---"}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-5">
                                        <div className="flex flex-col gap-0.5">
                                            <span className="text-xs text-gray-400 font-mono tracking-wider">{driver.license_number}</span>
                                            <span className="text-[9px] text-gray-600 uppercase">Expires: {new Date(driver.license_expiry).toLocaleDateString()}</span>
                                        </div>
                                    </td>
                                    <td className="p-5">
                                        <div className="flex items-center gap-2">
                                            {driver.is_verified ? (
                                                <>
                                                    <Shield size={14} className="text-green-500" />
                                                    <span className="text-[10px] text-green-500 font-bold uppercase tracking-tight">Verified</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Shield size={14} className="text-gray-600" />
                                                    <span className="text-[10px] text-gray-600 font-bold uppercase tracking-tight">Pending</span>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                    <td className="p-5 text-right last:pr-8 relative">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleDropdown(driver.id);
                                            }}
                                            className={`p-1.5 rounded-lg transition-colors ${activeDropdown === driver.id ? 'bg-white/10 text-white' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
                                        >
                                            <MoreHorizontal size={18} />
                                        </button>

                                        {activeDropdown === driver.id && (
                                            <>
                                                <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)} />
                                                <div className="absolute right-8 top-10 w-44 bg-[#1a1a1e] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden flex flex-col py-1 animate-in fade-in zoom-in-95 duration-200">
                                                    {!driver.is_verified && (
                                                        <button onClick={() => handleAction(driver.id, 'verify')} className="px-4 py-2.5 text-left text-xs font-medium text-gray-300 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-2">
                                                            <Shield size={14} /> Verify Driver
                                                        </button>
                                                    )}
                                                    {driver.status === 'suspended' ? (
                                                        <button onClick={() => handleAction(driver.id, 'reactivate')} className="px-4 py-2.5 text-left text-xs font-medium text-green-400 hover:bg-green-400/5 transition-colors flex items-center gap-2">
                                                            <RefreshCcw size={14} /> Reactivate
                                                        </button>
                                                    ) : (
                                                        <button onClick={() => handleAction(driver.id, 'suspend')} className="px-4 py-2.5 text-left text-xs font-medium text-red-400 hover:bg-red-400/5 transition-colors flex items-center gap-2">
                                                            <X size={14} /> Suspend Driver
                                                        </button>
                                                    )}
                                                    <div className="h-px bg-white/5 my-1" />
                                                    <button className="px-4 py-2.5 text-left text-xs font-medium text-gray-400 hover:bg-white/5 hover:text-white transition-colors flex items-center gap-2">
                                                        <Calendar size={14} /> History
                                                    </button>
                                                </div>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-6 border-t border-white/5 flex items-center justify-between">
                    <p className="text-[10px] text-gray-500">
                        Showing <span className="text-white font-bold">{Math.min((page - 1) * 10 + 1, totalDrivers)} - {Math.min(page * 10, totalDrivers)}</span> of <span className="text-white font-bold">{totalDrivers}</span> drivers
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
                            disabled={page * 10 >= totalDrivers || loading}
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* Add Driver Modal */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddModalOpen(false)} />
                    <div className="relative bg-[#141417] w-full max-w-lg rounded-[32px] border border-white/10 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-in fade-in zoom-in-95 duration-300">
                        {/* Header */}
                        <div className="p-8 border-b border-white/5 bg-white/[0.02]">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-2xl font-bold text-white">Register New Driver</h2>
                                    <p className="text-gray-500 text-sm mt-1">Add a new licensed professional to your fleet</p>
                                </div>
                                <button
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="p-2 bg-white/5 hover:bg-white/10 rounded-full text-gray-400 hover:text-white transition-all"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Form Body */}
                        <form onSubmit={handleRegisterDriver} className="flex flex-col max-h-[90vh]">
                            <div className="p-8 space-y-6 overflow-y-auto no-scrollbar">
                                {/* User Selection */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Select User</label>
                                    <select
                                        value={newDriver.userId}
                                        onChange={(e) => setNewDriver({ ...newDriver, userId: e.target.value })}
                                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2]/50 transition-all outline-none"
                                        required
                                    >
                                        <option value="">Select a user to promote...</option>
                                        {users.map(u => (
                                            <option key={u.id} value={u.id}>
                                                {u.firstName} {u.lastName} ({u.email})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {/* License Number */}
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">License Number</label>
                                        <input
                                            type="text"
                                            value={newDriver.licenseNumber}
                                            onChange={(e) => setNewDriver({ ...newDriver, licenseNumber: e.target.value })}
                                            placeholder="ABC-123456"
                                            className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2]/50 transition-all outline-none"
                                            required
                                        />
                                    </div>

                                    {/* License Expiry */}
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">License Expiry</label>
                                        <input
                                            type="date"
                                            value={newDriver.licenseExpiry}
                                            onChange={(e) => setNewDriver({ ...newDriver, licenseExpiry: e.target.value })}
                                            className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2]/50 transition-all outline-none"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* Vehicle Assignment */}
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Initial Vehicle (Optional)</label>
                                    <select
                                        value={newDriver.vehicleId}
                                        onChange={(e) => setNewDriver({ ...newDriver, vehicleId: e.target.value })}
                                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2]/50 transition-all outline-none"
                                    >
                                        <option value="">No vehicle assigned yet</option>
                                        {vehicles.map(v => (
                                            <option key={v.id} value={v.id}>
                                                {v.year} {v.make} {v.model} ({v.license_plate})
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="p-8 border-t border-white/5 bg-white/[0.02] flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="px-6 py-3 bg-white/5 text-gray-400 hover:text-white rounded-xl text-xs font-bold transition-all uppercase tracking-widest"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 py-3 bg-[#b3a2f2] text-[#0a0a0c] rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-[#b3a2f2]/20 hover:bg-[#9f8ce0] active:scale-95 transition-all disabled:opacity-50"
                                >
                                    {submitting ? "Registering..." : "Complete Registration"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
