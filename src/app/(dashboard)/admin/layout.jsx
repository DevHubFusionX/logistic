"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Users, Truck, BarChart3, Settings, Search, Bell, LogOut, Info, Banknote } from "lucide-react";
import { ProtectedRoute } from "@/components/auth";
import { useAuth } from "@/context/AuthContext";

const adminNavItems = [
    { id: 'dashboard', icon: LayoutDashboard, href: '/admin/overview' },
    { id: 'packages', icon: Package, href: '/admin/shipments' },
    { id: 'users', icon: Users, href: '/admin/users' },
    { id: 'drivers', icon: Truck, href: '/admin/drivers' },
    { id: 'analytics', icon: BarChart3, href: '/admin/analytics' },
    { id: 'pricing', icon: Banknote, href: '/admin/pricing' },
    { id: 'settings', icon: Settings, href: '/admin/settings' },
];

export default function AdminLayout({ children }) {
    const pathname = usePathname();
    const { user, logout } = useAuth();

    return (
        <ProtectedRoute requiredRole="admin">
            <div className="flex h-screen bg-[#0a0a0c] text-white overflow-hidden font-sans">
                {/* Minimalist Sidebar */}
                <aside className="w-20 bg-[#0a0a0c] border-r border-white/5 flex flex-col items-center py-8 gap-12">
                    {/* Brand */}
                    <Link href="/" className="text-xl font-bold tracking-tighter text-white hover:opacity-80 transition-opacity">FW</Link>

                    {/* Primary Nav */}
                    <nav className="flex-1 flex flex-col gap-6">
                        {adminNavItems.map((item) => {
                            const isActive = pathname.startsWith(item.href);
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    className={`p-3 rounded-xl flex justify-center transition-all duration-300 group relative ${isActive
                                        ? 'bg-[#b3a2f2]/10 text-[#b3a2f2] shadow-[0_0_20px_rgba(179,162,242,0.1)]'
                                        : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                                >
                                    <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                                    {/* Tooltip */}
                                    <span className="absolute left-14 bg-[#1a1a1e] text-white text-[10px] uppercase font-bold px-2 py-1 rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                                        {item.id}
                                    </span>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Logout/Settings at bottom */}
                    <button
                        onClick={logout}
                        className="p-3 text-gray-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                    >
                        <LogOut size={20} />
                    </button>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 flex flex-col h-screen overflow-hidden">
                    {/* Header */}
                    <header className="h-20 flex items-center justify-between px-8 shrink-0 bg-[#0a0a0c]/80 backdrop-blur-sm z-40">
                        <h1 className="text-xl font-medium text-gray-200 capitalise">
                            {pathname.split('/').pop() || 'Dashboard'}
                        </h1>

                        <div className="flex items-center gap-6">
                            {/* Search Bar */}
                            <div className="relative group">
                                <input
                                    type="text"
                                    placeholder="Search here..."
                                    className="bg-[#141417] border border-transparent focus:border-white/10 rounded-xl px-10 py-2.5 text-sm text-gray-300 w-64 focus:w-80 transition-all outline-none placeholder:text-gray-600"
                                />
                                <Search className="w-4 h-4 text-gray-600 absolute left-3.5 top-1/2 -translate-y-1/2 group-focus-within:text-[#b3a2f2] transition-colors" />
                            </div>

                            {/* Notifications & User */}
                            <div className="flex items-center gap-4 border-l border-white/5 pl-6">
                                <button className="relative text-gray-400 hover:text-white transition-all p-2 hover:bg-white/5 rounded-full">
                                    <Bell size={20} />
                                    <span className="absolute top-1.5 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0a0a0c]"></span>
                                </button>
                                <div className="flex items-center gap-3 ml-2 cursor-pointer hover:bg-white/5 p-1.5 rounded-xl transition-colors" onClick={() => window.location.href = '/admin/settings'}>
                                    <div className="text-right hidden sm:block">
                                        <p className="text-sm font-medium text-gray-200">
                                            {user?.firstName} {user?.lastName}
                                        </p>
                                        <p className="text-[10px] text-gray-500 capitalize">{user?.role || 'Admin'}</p>
                                    </div>
                                    <div className="w-10 h-10 rounded-xl bg-[#b3a2f2] flex items-center justify-center overflow-hidden">
                                        {user?.avatar ? (
                                            <img src={user.avatar} className="w-full h-full object-cover" alt="User" />
                                        ) : (
                                            <span className="text-[#0a0a0c] font-bold">
                                                {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </header>

                    {/* Content Container */}
                    <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
                        {children}
                    </div>
                </main>
            </div>
        </ProtectedRoute>
    );
}
