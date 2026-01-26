"use client";

import { useState, useEffect } from "react";
import {
    User,
    Mail,
    Phone,
    MapPin,
    Edit2,
    Shield,
    LogOut,
    History,
    Star,
    Award,
    Save,
    Camera,
    Loader2
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { userService } from "@/services";

export default function ProfilePage() {
    const { user: authUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [userData, setUserData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        role: "",
        location: "",
        joinedDate: "",
        avatar: "",
        shipments: 0,
        volume: 0,
        rating: 5.0
    });

    // Fetch user profile on mount
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const data = await userService.getProfile();
                setUserData({
                    firstName: data.firstName || "",
                    lastName: data.lastName || "",
                    email: data.email || "",
                    phone: data.phone || "",
                    company: "Load Swift NYC", // Default company
                    role: data.role || "user",
                    location: "New York, USA", // Default location
                    joinedDate: data.createdAt ? new Date(data.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : "",
                    avatar: data.avatar || "",
                    shipments: data.stats?.shipments || 0,
                    volume: data.stats?.volume || 0,
                    rating: data.stats?.rating || 5.0
                });
            } catch (err) {
                console.error("Failed to fetch profile:", err);
                setError("Failed to load profile. Please try again.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // Handle save profile
    const handleSaveProfile = async () => {
        if (!isEditing) {
            setIsEditing(true);
            return;
        }

        try {
            setIsSaving(true);
            setError(null);
            setSuccessMessage(null);

            await userService.updateProfile({
                firstName: userData.firstName,
                lastName: userData.lastName,
                phone: userData.phone
            });

            setSuccessMessage("Profile updated successfully!");
            setIsEditing(false);

            // Clear success message after 3 seconds
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err) {
            console.error("Failed to update profile:", err);
            setError(err.message || "Failed to update profile. Please try again.");
        } finally {
            setIsSaving(false);
        }
    };

    // Loading skeleton
    if (isLoading) {
        return (
            <div className="max-w-[1200px] mx-auto space-y-6 pb-12 px-4 md:px-0 animate-in fade-in duration-500 relative">
                {/* Header Skeleton */}
                <div className="bg-[#1E3A8A] rounded-2xl p-8 md:p-10 text-white relative overflow-hidden shadow-lg shadow-blue-900/10">
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        <div className="w-32 h-32 rounded-2xl bg-white/10 animate-pulse" />
                        <div className="flex-1 space-y-4">
                            <div className="h-8 bg-white/10 rounded w-48 animate-pulse" />
                            <div className="h-4 bg-white/10 rounded w-32 animate-pulse" />
                            <div className="flex gap-8 pt-2">
                                <div className="h-12 bg-white/10 rounded w-20 animate-pulse" />
                                <div className="h-12 bg-white/10 rounded w-20 animate-pulse" />
                                <div className="h-12 bg-white/10 rounded w-20 animate-pulse" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Skeleton */}
                <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12 lg:col-span-8 bg-white rounded-2xl p-6 md:p-8 border border-slate-200">
                        <div className="flex items-center justify-center py-16">
                            <Loader2 className="w-8 h-8 text-[#1E3A8A] animate-spin" />
                            <span className="ml-3 text-slate-500">Loading profile...</span>
                        </div>
                    </div>
                    <div className="col-span-12 lg:col-span-4 space-y-6">
                        <div className="bg-white rounded-2xl p-6 border border-slate-200 h-64 animate-pulse" />
                    </div>
                </div>
            </div>
        );
    }

    const avatarUrl = userData.avatar || `https://ui-avatars.com/api/?name=${userData.firstName || 'U'}&background=444&color=fff&size=128&bold=true`;

    return (
        <div className="max-w-[1400px] mx-auto space-y-8 pb-20 px-4 md:px-8 animate-in fade-in duration-700 relative">

            {/* Background Accent Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#b3a2f2]/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#b3a2f2]/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Success/Error Alerts */}
            {successMessage && (
                <div className="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-8 py-4 rounded-[20px] shadow-2xl shadow-emerald-500/20 animate-in slide-in-from-right-10 duration-500 flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <Save size={16} />
                    </div>
                    <span className="text-xs font-black uppercase tracking-widest">{successMessage}</span>
                </div>
            )}
            {error && (
                <div className="fixed top-8 right-8 z-[100] bg-rose-500 text-white px-8 py-4 rounded-[20px] shadow-2xl shadow-rose-500/20 animate-in slide-in-from-right-10 duration-500 flex items-center gap-3">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                        <Shield size={16} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Security Alert</p>
                        <p className="text-xs font-bold">{error}</p>
                    </div>
                    <button onClick={() => setError(null)} className="ml-4 hover:scale-110 transition-transform">×</button>
                </div>
            )}

            {/* Header / Brand Profile */}
            <div className="bg-white rounded-[40px] p-6 md:p-12 text-slate-900 relative overflow-hidden shadow-sm border border-slate-100 group">
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
                    <div className="relative group shrink-0">
                        <div className="w-40 h-40 rounded-[32px] overflow-hidden border-8 border-slate-50 shadow-2xl relative transition-transform duration-700 group-hover:scale-[1.02]">
                            <img
                                src={avatarUrl}
                                className="w-full h-full object-cover"
                                alt="Profile"
                            />
                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center cursor-pointer backdrop-blur-sm">
                                <Camera className="w-10 h-10 text-white mb-2" />
                                <span className="text-[8px] font-black text-white uppercase tracking-widest">Update Photo</span>
                            </div>
                        </div>
                        <div className="absolute -bottom-2 -right-2 w-14 h-14 bg-white rounded-[24px] flex items-center justify-center border-4 border-slate-50 shadow-xl text-[#b3a2f2]">
                            <Award className="w-6 h-6" />
                        </div>
                    </div>

                    <div className="text-center md:text-left space-y-6 flex-1">
                        <div>
                            <div className="flex flex-col md:flex-row md:items-center gap-4 justify-center md:justify-start">
                                <h1 className="text-4xl font-black text-slate-900 tracking-tighter">{userData.firstName} {userData.lastName}</h1>
                                <span className="bg-[#b3a2f2]/10 text-[#7c66dc] text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-[#b3a2f2]/20">
                                    {userData.role === 'admin' ? 'System Administrator' : 'Executive Member'}
                                </span>
                            </div>
                            <p className="text-slate-400 text-base font-bold mt-2 uppercase tracking-tight">
                                {userData.role === 'admin' ? 'Logistics Coordinator' : 'Active Member'} at <span className="text-slate-900">{userData.company}</span>
                            </p>
                        </div>

                        <div className="flex items-center justify-center md:justify-start gap-6 md:gap-12 pt-4">
                            <div className="text-center md:text-left">
                                <div className="text-2xl font-black text-slate-900 tracking-tighter leading-none">{userData.shipments}</div>
                                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-2">Shipments</div>
                            </div>
                            <div className="w-px h-10 bg-slate-100" />
                            <div className="text-center md:text-left">
                                <div className="text-2xl font-black text-slate-900 tracking-tighter leading-none">
                                    ₦{userData.volume >= 1000000
                                        ? (userData.volume / 1000000).toFixed(1) + 'M'
                                        : (userData.volume / 1000).toFixed(0) + 'K'}
                                </div>
                                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-2">Volume</div>
                            </div>
                            <div className="w-px h-10 bg-slate-100" />
                            <div className="text-center md:text-left">
                                <div className="text-2xl font-black text-slate-900 tracking-tighter leading-none flex items-center gap-2 justify-center md:justify-start">
                                    {userData.rating.toFixed(1)} <Star className="w-4 h-4 fill-[#b3a2f2] text-[#b3a2f2]" />
                                </div>
                                <div className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-2">Rating</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#b3a2f2]/5 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none group-hover:scale-110 transition-transform duration-1000" />
            </div>

            <div className="grid grid-cols-12 gap-8 relative z-10">

                {/* Personal Information */}
                <div className="col-span-12 lg:col-span-8 bg-white rounded-[40px] p-6 md:p-10 border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-12">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-[#b3a2f2] border border-slate-100">
                                <User className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tighter">Profile Details</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Authentic Member Records</p>
                            </div>
                        </div>
                        <button
                            onClick={handleSaveProfile}
                            disabled={isSaving}
                            className={`flex items-center gap-3 text-[10px] font-black uppercase tracking-widest px-8 py-3.5 rounded-[20px] transition-all active:scale-95 disabled:opacity-50 ${isEditing
                                ? 'bg-[#b3a2f2] text-white shadow-xl shadow-[#b3a2f2]/20 border-b-4 border-[#9a89e0]'
                                : 'bg-slate-50 text-slate-500 hover:bg-white hover:text-[#b3a2f2] border border-slate-100 hover:shadow-lg'
                                }`}
                        >
                            {isSaving ? (
                                <><Loader2 className="w-4 h-4 animate-spin" /> Syncing</>
                            ) : isEditing ? (
                                <><Save className="w-4 h-4" /> Commit Changes</>
                            ) : (
                                <><Edit2 className="w-4 h-4" /> Modify Profile</>
                            )}
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Fields */}
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">First Name</label>
                                <input
                                    type="text"
                                    readOnly={!isEditing}
                                    value={userData.firstName}
                                    onChange={(e) => setUserData({ ...userData, firstName: e.target.value })}
                                    className={`w-full bg-slate-50/50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-800 transition-all outline-none ${isEditing ? 'focus:bg-white focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10' : 'hover:border-slate-300'
                                        }`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Official Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                    <input
                                        type="email"
                                        readOnly
                                        value={userData.email}
                                        className="w-full bg-slate-50/30 border border-slate-100 rounded-[20px] pl-14 pr-6 py-4 text-sm font-bold text-slate-400 cursor-not-allowed italic"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Operational Base</label>
                                <div className="relative">
                                    <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b3a2f2]" />
                                    <input
                                        type="text"
                                        readOnly={!isEditing}
                                        value={userData.location}
                                        onChange={(e) => setUserData({ ...userData, location: e.target.value })}
                                        className={`w-full bg-slate-50/50 border border-slate-200 rounded-[20px] pl-14 pr-6 py-4 text-sm font-bold text-slate-800 transition-all outline-none ${isEditing ? 'focus:bg-white focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10' : ''
                                            }`}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Last Name</label>
                                <input
                                    type="text"
                                    readOnly={!isEditing}
                                    value={userData.lastName}
                                    onChange={(e) => setUserData({ ...userData, lastName: e.target.value })}
                                    className={`w-full bg-slate-50/50 border border-slate-200 rounded-[20px] px-6 py-4 text-sm font-bold text-slate-800 transition-all outline-none ${isEditing ? 'focus:bg-white focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10' : 'hover:border-slate-300'
                                        }`}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Direct Line</label>
                                <div className="relative">
                                    <Phone className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-[#b3a2f2]" />
                                    <input
                                        type="text"
                                        readOnly={!isEditing}
                                        value={userData.phone}
                                        onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                                        className={`w-full bg-slate-50/50 border border-slate-200 rounded-[20px] pl-14 pr-6 py-4 text-sm font-bold text-slate-800 transition-all outline-none ${isEditing ? 'focus:bg-white focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10' : ''
                                            }`}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Commissioned Since</label>
                                <div className="w-full bg-slate-50/30 border border-slate-100 rounded-[20px] px-6 py-4 text-sm font-black text-slate-400 cursor-not-allowed">
                                    {userData.joinedDate}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Stats & Security */}
                <div className="col-span-12 lg:col-span-4 space-y-8">

                    {/* Security Segment */}
                    <div className="bg-white rounded-[40px] p-6 md:p-10 border border-slate-100 shadow-sm relative overflow-hidden group">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-500 border border-emerald-100 shadow-sm">
                                <Shield className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">Aegis Protection</h3>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Active Security Protocol</p>
                            </div>
                        </div>

                        <div className="flex flex-col items-center justify-center py-4">
                            <div className="relative w-40 h-40 flex items-center justify-center mb-8">
                                <svg className="absolute inset-0 w-full h-full -rotate-90">
                                    <circle cx="80" cy="80" r="72" className="fill-none stroke-slate-50 stroke-[12px]" />
                                    <circle cx="80" cy="80" r="72" className="fill-none stroke-[#b3a2f2] stroke-[12px]" strokeDasharray="452.39" strokeDashoffset="90" strokeLinecap="round" />
                                </svg>
                                <div className="text-center">
                                    <span className="text-4xl font-black text-slate-900 tracking-tighter">80%</span>
                                    <span className="block text-[9px] font-black text-[#b3a2f2] uppercase tracking-[0.2em] mt-1">Fortress</span>
                                </div>
                            </div>
                            <div className="text-center w-full">
                                <p className="text-xs font-bold text-slate-400 mb-8 px-6 leading-relaxed uppercase tracking-tight">Enable biometric authentication to reach 100% security ceiling.</p>
                                <button className="w-full bg-[#b3a2f2] hover:bg-[#9a89e0] text-white py-5 rounded-[24px] text-[10px] font-black uppercase tracking-widest shadow-xl shadow-[#b3a2f2]/20 active:scale-95 transition-all">
                                    Fortify Account
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Session Management */}
                    <div className="bg-slate-50/50 rounded-[32px] p-8 border border-slate-100 text-center">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-300 mx-auto mb-4 shadow-sm border border-slate-100">
                            <LogOut className="w-6 h-6" />
                        </div>
                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-1">Active Fleet Signal</h4>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-6">Device: Chrome 118 (Desktop) • Location: Lagos, NG</p>
                        <button className="text-[10px] font-black text-rose-400 hover:text-rose-500 uppercase tracking-[0.2em] transition-colors">
                            Purge All Sessions
                        </button>
                    </div>

                </div>

                {/* Ledger Feed */}
                <div className="col-span-12 bg-white rounded-[40px] p-6 md:p-10 border border-slate-100 shadow-sm">
                    <div className="flex items-center justify-between mb-10 px-2">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 border border-slate-100">
                                <History className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tighter">Event Ledger</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Audit Trail of Member Activity</p>
                            </div>
                        </div>
                        <button className="text-[10px] font-black text-[#b3a2f2] uppercase tracking-[0.2em] hover:opacity-70 transition-opacity">Manifest All Events</button>
                    </div>

                    <div className="space-y-4 px-2">
                        {[
                            { title: 'Profile Re-assignment', date: 'Jan 24, 10:15 PM', desc: 'System initialized update for primary contact records.', icon: User },
                            { title: 'Security Protocol Check', date: 'Jan 24, 8:45 AM', desc: 'Biometric verification successful on authorized node.', icon: Shield },
                            { title: 'Tier Manifest Upgrade', date: 'Jan 15, 11:00 AM', desc: 'Account verified and promoted to Executive Member tier.', icon: Star },
                        ].map((item, i) => (
                            <div key={i} className="flex gap-6 items-center p-6 rounded-[32px] hover:bg-slate-50 transition-all duration-300 border border-transparent hover:border-slate-100 group">
                                <div className="w-14 h-14 bg-slate-50 group-hover:bg-white rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-[#b3a2f2] shrink-0 transition-all shadow-sm group-hover:shadow-md border border-slate-100">
                                    <item.icon className="w-6 h-6" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="text-base font-black text-slate-900 tracking-tighter">{item.title}</h4>
                                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest bg-slate-50 px-3 py-1 rounded-full group-hover:bg-[#b3a2f2]/10 group-hover:text-[#b3a2f2] transition-all">{item.date}</span>
                                    </div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-tight">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
