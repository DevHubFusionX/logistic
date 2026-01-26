"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ChevronDown, Shield, Zap, Truck, FileCheck, Info, Briefcase, Mail, Home, Package, MapPin, Menu, X, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
    { title: "HOME", href: "/", icon: <Home className="w-4 h-4" /> },
    { title: "SHIPPING", href: "/shipping", icon: <Package className="w-4 h-4" /> },
    { title: "TRACKING", href: "/tracking", icon: <MapPin className="w-4 h-4" /> },
    {
        title: "SOLUTIONS",
        href: "/solutions",
        dropdown: [
            { title: "AI-Guarded Freight", href: "/solutions#guarded", icon: <Shield className="w-4 h-4" /> },
            { title: "Predictive Operations", href: "/solutions#predictive", icon: <Zap className="w-4 h-4" /> },
            { title: "Fault-Tolerant Last Mile", href: "/solutions#last-mile", icon: <Truck className="w-4 h-4" /> },
            { title: "Auto-Customs Clearance", href: "/solutions#customs", icon: <FileCheck className="w-4 h-4" /> },
        ]
    },
    {
        title: "COMPANY",
        href: "/about",
        dropdown: [
            { title: "About Us", href: "/about", icon: <Info className="w-4 h-4" /> },
            { title: "Careers", href: "/careers", icon: <Briefcase className="w-4 h-4" /> },
            { title: "Contact", href: "/contact", icon: <Mail className="w-4 h-4" /> },
        ]
    },
];

export default function Navbar() {
    const { user } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleMouseEnter = (title) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setActiveDropdown(title);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setActiveDropdown(null);
        }, 200);
    };

    // Filter links based on auth state
    const filteredLinks = NAV_LINKS.filter(link => {
        if (link.auth && !user) return false;
        if (link.guest && user) return false;
        return true;
    });

    return (
        <>
            <div className="fixed top-0 left-0 right-0 z-50">
                <header
                    className={`transition-all duration-500 ease-in-out ${scrolled
                        ? "bg-[#1E3A8A]/95 backdrop-blur-xl py-3 border-b border-white/5 shadow-lg"
                        : "bg-transparent py-5"
                        }`}
                >
                    <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group z-50 relative">
                            <div className="w-9 h-9 bg-[#0D9488] rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-all duration-300 shadow-lg shadow-[#0D9488]/20">
                                <Shield className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-lg font-black text-white tracking-widest uppercase">Logi<span className="text-[#F59E0B]">Peace</span></span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-1">
                            {filteredLinks.map((item) => (
                                <div
                                    key={item.title}
                                    className="relative py-2 px-3"
                                    onMouseEnter={() => item.dropdown && handleMouseEnter(item.title)}
                                    onMouseLeave={() => item.dropdown && handleMouseLeave()}
                                >
                                    <Link
                                        href={item.href}
                                        className="text-[10px] font-bold text-white/80 hover:text-white hover:bg-white/10 transition-all uppercase tracking-[0.15em] flex items-center gap-1.5 px-3 py-2 rounded-lg"
                                    >
                                        {item.title}
                                        {item.dropdown && (
                                            <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${activeDropdown === item.title ? "rotate-180" : ""}`} />
                                        )}
                                    </Link>

                                    {/* Dropdown Menu */}
                                    {item.dropdown && (
                                        <div
                                            className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-300 ${activeDropdown === item.title ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-2"
                                                }`}
                                        >
                                            <div className="bg-[#1E3A8A] border border-white/10 rounded-xl shadow-2xl p-2 min-w-[220px] overflow-hidden">
                                                <div className="grid gap-1">
                                                    {item.dropdown.map((subItem) => (
                                                        <Link
                                                            key={subItem.title}
                                                            href={subItem.href}
                                                            className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-colors group"
                                                        >
                                                            <div className="w-7 h-7 rounded-md bg-[#0D9488]/10 flex items-center justify-center text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white transition-all">
                                                                {subItem.icon}
                                                            </div>
                                                            <span className="text-[10px] font-bold text-white/70 group-hover:text-white transition-colors uppercase tracking-wider">
                                                                {subItem.title}
                                                            </span>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>

                        {/* Right Side Actions & Mobile Trigger */}
                        <div className="flex items-center gap-6">
                            <div className="hidden xl:flex items-center gap-3 border-r border-white/10 pr-6">
                                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                                    <Mail className="w-3.5 h-3.5 text-[#0D9488]" />
                                </div>
                                <div>
                                    <span className="text-[9px] font-bold text-white/50 block uppercase tracking-wider">Support 24/7</span>
                                    <span className="text-[10px] font-bold text-white tracking-widest">+234 LOGIPEACE</span>
                                </div>
                            </div>

                            <Link
                                href={user ? "/user/overview" : "/signup"}
                                className="hidden sm:inline-flex relative group items-center gap-2 px-5 py-2.5 bg-[#0D9488] text-white text-[10px] font-bold tracking-[0.15em] uppercase rounded-lg overflow-hidden transition-all shadow-lg shadow-[#0D9488]/20 hover:shadow-teal-500/30"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {user ? (
                                        <>
                                            <User className="w-3.5 h-3.5" />
                                            <span>Dashboard</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Get Started</span>
                                            <ChevronDown className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform -rotate-90" />
                                        </>
                                    )}
                                </span>
                            </Link>

                            {/* Mobile Menu Button */}
                            <button
                                className="lg:hidden text-white hover:text-[#0D9488] transition-colors z-50 relative"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </header>
            </div>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-40 bg-[#1E3A8A] flex flex-col pt-24 px-6 overflow-y-auto lg:hidden"
                    >
                        <nav className="space-y-6">
                            {filteredLinks.map((item) => (
                                <div key={item.title} className="border-b border-white/5 pb-4">
                                    <Link
                                        href={item.href}
                                        onClick={() => !item.dropdown && setMobileMenuOpen(false)}
                                        className="text-xl font-black text-white uppercase tracking-tight flex items-center justify-between"
                                    >
                                        {item.title}
                                    </Link>

                                    {item.dropdown && (
                                        <div className="mt-4 pl-4 grid gap-3">
                                            {item.dropdown.map(subItem => (
                                                <Link
                                                    key={subItem.title}
                                                    href={subItem.href}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className="flex items-center gap-3 text-blue-200"
                                                >
                                                    <div className="w-6 h-6 rounded bg-white/5 flex items-center justify-center">
                                                        {subItem.icon}
                                                    </div>
                                                    <span className="text-xs font-bold uppercase tracking-wider">{subItem.title}</span>
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="pt-6">
                                <Link
                                    href={user ? "/user/overview" : "/signup"}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#0D9488] text-white font-bold uppercase tracking-widest rounded-xl hover:bg-teal-700 transition-colors"
                                >
                                    {user ? "Go to Dashboard" : "Get Started Now"}
                                </Link>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
