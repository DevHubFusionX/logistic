"use client";

import { useState, useEffect } from "react";
import { User, Lock, Bell, Building, CreditCard, Save, Monitor, Smartphone, Check, Loader2, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { userService } from "@/services/users";

export default function AdminSettingsPage() {
    const { user, refreshUser } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);

    // Profile form state
    const [profileData, setProfileData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        bio: "Senior Logistics Manager with 10+ years experience." // Bio isn't in DB yet, keeping as local state
    });

    // Password form state
    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [notifications, setNotifications] = useState({
        email: true,
        push: true,
        sms: false
    });

    useEffect(() => {
        if (user) {
            setProfileData(prev => ({
                ...prev,
                firstName: user.firstName || "",
                lastName: user.lastName || "",
                email: user.email || "",
                phone: user.phone || ""
            }));
        }
    }, [user]);

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);
        try {
            await userService.updateProfile({
                firstName: profileData.firstName,
                lastName: profileData.lastName,
                phone: profileData.phone
            });
            await refreshUser();
            setSuccess("Profile updated successfully!");
        } catch (err) {
            setError(err.message || "Failed to update profile");
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordUpdate = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        setLoading(true);
        setError(null);
        setSuccess(null);
        try {
            await userService.changePassword(passwordData.currentPassword, passwordData.newPassword);
            setSuccess("Password updated successfully!");
            setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
        } catch (err) {
            setError(err.message || "Failed to update password");
        } finally {
            setLoading(false);
        }
    };

    const menuItems = [
        { id: 'profile', label: 'My Profile', icon: User },
        { id: 'organization', label: 'Organization', icon: Building },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Lock },
        { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 min-h-screen">
            {/* Page Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Settings</h1>
                    <p className="text-gray-500 text-sm mt-1">Manage your account preferences and platform configuration</p>
                </div>
                {success && (
                    <div className="bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-2 rounded-xl text-xs flex items-center gap-2 animate-in fade-in zoom-in duration-300">
                        <Check size={14} /> {success}
                    </div>
                )}
                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-2 rounded-xl text-xs flex items-center gap-2 animate-in fade-in zoom-in duration-300">
                        <AlertCircle size={14} /> {error}
                    </div>
                )}
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Settings Sidebar */}
                <div className="w-full lg:w-64 shrink-0">
                    <div className="bg-[#141417] border border-white/5 rounded-[24px] overflow-hidden p-2 flex flex-col gap-1 sticky top-8">
                        {menuItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveTab(item.id);
                                        setError(null);
                                        setSuccess(null);
                                    }}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeTab === item.id
                                        ? 'bg-[#b3a2f2] text-[#0a0a0c] shadow-lg'
                                        : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                >
                                    <Icon size={16} />
                                    {item.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 space-y-6 text-white transition-all duration-300">

                    {/* PROFILE SETTINGS */}
                    {activeTab === 'profile' && (
                        <form onSubmit={handleProfileUpdate} className="bg-[#141417] border border-white/5 rounded-[32px] p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div>
                                <h2 className="text-xl font-bold text-white">Public Profile</h2>
                                <p className="text-gray-500 text-xs mt-1">This will be displayed on your profile</p>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="relative group cursor-pointer">
                                    <div className="w-24 h-24 rounded-full bg-[#b3a2f2] flex items-center justify-center overflow-hidden border-4 border-[#1a1a1e]">
                                        {user?.avatar ? (
                                            <img src={user.avatar} className="w-full h-full object-cover" alt="Profile" />
                                        ) : (
                                            <span className="text-3xl font-bold text-[#0a0a0c]">
                                                {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                                            </span>
                                        )}
                                    </div>
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-[10px] bg-black/50 text-white px-2 py-1 rounded">Update</span>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex gap-4">
                                        <button type="button" className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white hover:bg-white/10 transition-all">Change Avatar</button>
                                        <button type="button" className="px-4 py-2 text-red-400 hover:bg-red-400/10 rounded-xl text-xs font-bold transition-all">Remove</button>
                                    </div>
                                    <p className="text-[10px] text-gray-500 mt-2">Recommended: 400x400px. JPG or PNG.</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">First Name</label>
                                    <input
                                        type="text"
                                        value={profileData.firstName}
                                        onChange={(e) => setProfileData({ ...profileData, firstName: e.target.value })}
                                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2] focus:ring-1 focus:ring-[#b3a2f2] outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Last Name</label>
                                    <input
                                        type="text"
                                        value={profileData.lastName}
                                        onChange={(e) => setProfileData({ ...profileData, lastName: e.target.value })}
                                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2] focus:ring-1 focus:ring-[#b3a2f2] outline-none transition-all"
                                    />
                                </div>
                                <div className="col-span-1 md:col-span-1 space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Email Address</label>
                                    <input
                                        type="email"
                                        value={profileData.email}
                                        disabled
                                        className="w-full bg-[#0a0a0c]/50 border border-white/5 rounded-xl px-4 py-3 text-sm text-gray-500 cursor-not-allowed outline-none"
                                    />
                                </div>
                                <div className="col-span-1 md:col-span-1 space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Phone</label>
                                    <input
                                        type="tel"
                                        value={profileData.phone}
                                        onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2] focus:ring-1 focus:ring-[#b3a2f2] outline-none transition-all"
                                    />
                                </div>
                                <div className="col-span-1 md:col-span-2 space-y-2">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Bio</label>
                                    <textarea
                                        rows={4}
                                        value={profileData.bio}
                                        onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                                        className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2] focus:ring-1 focus:ring-[#b3a2f2] outline-none transition-all resize-none"
                                    ></textarea>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-white/5 flex justify-end">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-6 py-2.5 bg-[#b3a2f2] text-[#0a0a0c] rounded-xl text-xs font-bold hover:bg-[#9f8ce0] transition-all shadow-[0_0_20px_rgba(179,162,242,0.3)] flex items-center gap-2 disabled:opacity-50"
                                >
                                    {loading ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    )}

                    {/* NOTIFICATION SETTINGS */}
                    {activeTab === 'notifications' && (
                        <div className="bg-[#141417] border border-white/5 rounded-[32px] p-8 space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                            <div>
                                <h2 className="text-xl font-bold text-white">Notifications</h2>
                                <p className="text-gray-500 text-xs mt-1">Manage how you receive updates and alerts</p>
                            </div>

                            <div className="space-y-6">
                                {['Email Notifications', 'Push Notifications', 'SMS Alerts'].map((type, i) => {
                                    const key = type.split(' ')[0].toLowerCase();
                                    const isActive = notifications[key];
                                    return (
                                        <div key={i} className="flex items-center justify-between p-4 bg-[#0a0a0c] border border-white/5 rounded-xl">
                                            <div>
                                                <h3 className="text-sm font-bold text-white">{type}</h3>
                                                <p className="text-[10px] text-gray-500 mt-0.5">Receive updates about your fleet via {type.toLowerCase()}</p>
                                            </div>
                                            <button
                                                onClick={() => setNotifications({ ...notifications, [key]: !isActive })}
                                                className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${isActive ? 'bg-[#b3a2f2]' : 'bg-white/10'}`}
                                            >
                                                <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-all duration-300 ${isActive ? 'translate-x-6' : 'translate-x-0'}`}></div>
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* SECURITY SETTINGS */}
                    {activeTab === 'security' && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                            <form onSubmit={handlePasswordUpdate} className="bg-[#141417] border border-white/5 rounded-[32px] p-8 space-y-8">
                                <div>
                                    <h2 className="text-xl font-bold text-white">Password & Security</h2>
                                    <p className="text-gray-500 text-xs mt-1">Manage your access credentials</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Current Password</label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            required
                                            value={passwordData.currentPassword}
                                            onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                                            className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2] outline-none transition-all"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">New Password</label>
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                required
                                                value={passwordData.newPassword}
                                                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                                className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2] outline-none transition-all"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Confirm Password</label>
                                            <input
                                                type="password"
                                                placeholder="••••••••"
                                                required
                                                value={passwordData.confirmPassword}
                                                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                                                className="w-full bg-[#0a0a0c] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-[#b3a2f2] outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex justify-end pt-2">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="px-6 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-bold transition-all disabled:opacity-50"
                                        >
                                            {loading ? <Loader2 size={16} className="animate-spin" /> : "Update Password"}
                                        </button>
                                    </div>
                                </div>
                            </form>

                            <div className="bg-[#141417] border border-white/5 rounded-[32px] p-8">
                                <h3 className="text-sm font-bold text-white mb-6">Active Sessions</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-[#0a0a0c] rounded-xl border border-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                                                <Monitor size={20} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-white">Current Session</p>
                                                <p className="text-[10px] text-gray-500">San Francisco, USA • Active Now</p>
                                            </div>
                                        </div>
                                        <span className="flex items-center gap-1 text-[10px] font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded">
                                            <Check size={10} /> Current
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-[#0a0a0c] rounded-xl border border-white/5">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-gray-500/10 flex items-center justify-center text-gray-400">
                                                <Smartphone size={20} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-gray-300">iPhone 14 Pro - App</p>
                                                <p className="text-[10px] text-gray-500">San Francisco, USA • 2 hours ago</p>
                                            </div>
                                        </div>
                                        <button type="button" className="text-[10px] font-bold text-red-400 hover:bg-red-400/10 px-2 py-1 rounded transition-colors">
                                            Revoke
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Placeholder for other tabs */}
                    {(activeTab === 'organization' || activeTab === 'billing') && (
                        <div className="bg-[#141417] border border-white/5 rounded-[32px] p-16 flex flex-col items-center justify-center text-center animate-in fade-in slide-in-from-right-4 duration-500">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                                <Lock size={32} className="text-gray-500" />
                            </div>
                            <h3 className="text-xl font-bold text-white">Restricted Access</h3>
                            <p className="text-gray-500 text-sm mt-2 max-w-sm">This section is currently under development or requires higher administrative privileges to access.</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}
