"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Package,
    MapPin,
    User,
    LifeBuoy,
    Settings,
    BarChart3,
    Users,
    Truck,
    LogOut,
    Shield,
    Menu,
    X,
    Bell,
    Banknote
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";

export default function Sidebar({ userType = "user" }) {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const adminLinks = [
        { href: "/admin/overview", label: "Overview", icon: LayoutDashboard },
        { href: "/admin/shipments", label: "Shipments", icon: Package },
        { href: "/admin/users", label: "Users", icon: Users },
        { href: "/admin/drivers", label: "Drivers", icon: Truck },
        { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
        { href: "/admin/pricing", label: "Pricing", icon: Banknote },
        { href: "/admin/settings", label: "Settings", icon: Settings },
    ];

    const userLinks = [
        { href: "/user/overview", label: "Dashboard", icon: LayoutDashboard },
        { href: "/user/shipments", label: "My Shipments", icon: Package },
        { href: "/user/tracking", label: "Track Shipment", icon: MapPin },
        { href: "/user/profile", label: "Profile", icon: User },
        { href: "/user/support", label: "Support", icon: LifeBuoy },
    ];

    const links = userType === "admin" ? adminLinks : userLinks;
    const isUser = userType === "user";

    const sidebarClasses = isUser
        ? "bg-white border-r border-slate-100 text-slate-600"
        : "bg-[#1E3A8A] text-white";

    return (
        <>
            {/* Mobile Header */}
            <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md border-b border-slate-100 z-50 px-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#b3a2f2] rounded-lg flex items-center justify-center">
                        <Shield className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-[#1E3A8A] tracking-tighter">LogiPeace</span>
                </div>
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-colors"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </header>

            {/* Sidebar Overlay (Mobile) */}
            {isMobileMenuOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Main Sidebar */}
            <aside className={`
                fixed top-0 left-0 bottom-0 z-45 w-64 transition-transform duration-300 transform shadow-xl lg:shadow-none
                ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
                ${sidebarClasses}
                lg:z-40 lg:flex-shrink-0
            `}>
                {/* Logo Area */}
                <div className="h-24 px-6 flex items-center mb-4">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${isUser ? 'bg-[#b3a2f2]' : 'bg-[#0D9488]'} rounded-xl flex items-center justify-center shadow-lg`}>
                            <Shield className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className={`text-xl font-black tracking-widest uppercase leading-none ${isUser ? 'text-[#1E3A8A]' : 'text-white'}`}>Logi<span className="text-[#F59E0B]">Peace</span></h2>
                            <p className={`text-[9px] font-bold uppercase tracking-[0.2em] mt-1 ${isUser ? 'text-slate-400' : 'text-blue-200'}`}>Global Logistics</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto">
                    {links.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`flex items-center gap-4 px-5 py-3 rounded-xl transition-all duration-200 group relative ${isActive
                                    ? isUser
                                        ? "bg-[#b3a2f2]/10 text-[#7c66dc] font-bold"
                                        : "bg-[#0D9488] text-white shadow-lg font-bold"
                                    : isUser
                                        ? "text-slate-500 hover:bg-slate-50 hover:text-[#7c66dc] font-medium"
                                        : "text-blue-100 hover:bg-white/5 hover:text-white font-medium"
                                    }`}
                            >
                                <link.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive
                                    ? isUser ? "text-[#7c66dc]" : "text-white"
                                    : isUser ? "text-slate-400" : "text-blue-300 group-hover:text-white"
                                    }`} />
                                <span className="text-sm tracking-wide">{link.label}</span>

                                {isActive && (
                                    <div className={`absolute right-3 w-1.5 h-1.5 rounded-full animate-pulse ${isUser ? 'bg-[#7c66dc]' : 'bg-white'}`} />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Footer / User Profile & Logout */}
                <div className="p-4 mt-auto border-t border-slate-100">
                    {isUser && user && (
                        <div className="flex items-center gap-3 px-2 mb-4">
                            <div className="w-10 h-10 rounded-xl bg-[#b3a2f2] flex items-center justify-center font-bold text-white shadow-sm">
                                {user.firstName?.[0]}{user.lastName?.[0]}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-bold text-[#1E3A8A] truncate">{user.firstName} {user.lastName}</p>
                                <p className="text-[10px] font-medium text-slate-400 truncate capitalize">{user.role}</p>
                            </div>
                        </div>
                    )}
                    <button
                        onClick={logout}
                        className={`flex items-center gap-4 px-5 py-3.5 w-full rounded-xl transition-all group ${isUser
                            ? "text-slate-500 hover:bg-red-50 hover:text-red-500"
                            : "text-blue-200 hover:bg-red-500/10 hover:text-red-200"
                            }`}
                    >
                        <LogOut className={`w-5 h-5 transition-transform group-hover:-translate-x-1 ${isUser ? 'text-slate-400 group-hover:text-red-500' : 'text-blue-300'}`} />
                        <span className="text-sm font-bold tracking-wide">Log Out</span>
                    </button>
                </div>
            </aside>

            {/* Pushing content in desktop layout */}
            <div className="hidden lg:block w-64 flex-shrink-0" />
        </>
    );
}
