"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, LayoutDashboard, Radio, Plane, Ship, AlertCircle, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
    const router = useRouter();
    const { login, loading: authLoading, error: authError } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            const result = await login(email, password);

            if (result.success) {
                const userRole = result.user?.role?.toLowerCase();

                // Redirect based on user role
                if (userRole === "admin") {
                    router.push("/admin/overview");
                } else {
                    router.push("/user/overview");
                }
            } else {
                setError(result.error || "Login failed. Please check your credentials.");
            }
        } catch (err) {
            console.error(err);
            setError("An unexpected error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    // Demo login handlers for quick testing
    const handleDemoLogin = async (role) => {
        setIsLoading(true);
        setError("");

        // Simulate API response with role
        const demoUsers = {
            user: { email: "user@logipeace.com", role: "user", name: "John Doe" },
            admin: { email: "admin@logipeace.com", role: "admin", name: "Admin User" }
        };

        const userData = demoUsers[role];
        localStorage.setItem("user", JSON.stringify(userData));
        localStorage.setItem("token", "demo-token-" + role);

        // Small delay for UX
        await new Promise(resolve => setTimeout(resolve, 500));

        if (role === "admin") {
            router.push("/admin/overview");
        } else {
            router.push("/user/overview");
        }
    };

    return (
        <main className="min-h-screen flex bg-slate-50 font-sans antialiased selection:bg-[#0D9488] selection:text-white overflow-hidden">

            {/* Left Side: Control Tower / Radar Visuals (HIDDEN ON MOBILE) */}
            <div className="hidden md:flex w-1/2 bg-[#020617] relative flex-col justify-between p-12 lg:p-20 text-white overflow-hidden">

                {/* Background: Radar Grid */}
                <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-[#020617] to-[#020617]"></div>
                    {/* Concentric Circles */}
                    <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] opacity-30" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="20" fill="none" stroke="currentColor" strokeWidth="0.2" className="text-blue-500" />
                        <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.2" className="text-blue-500" />
                        <circle cx="50" cy="50" r="50" fill="none" stroke="currentColor" strokeWidth="0.2" className="text-blue-500" />
                    </svg>
                </div>

                {/* Animated Scanner Effect */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <motion.div
                        className="w-[800px] h-[800px] bg-[conic-gradient(from_0deg_at_50%_50%,_transparent_0deg,_transparent_300deg,_rgba(56,189,248,0.1)_360deg)] rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8, ease: "linear", repeat: Infinity }}
                    />
                </div>

                {/* Decorative Moving Icons (Blips on Radar) */}
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        className="absolute top-1/3 left-1/3 text-emerald-400"
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                    >
                        <Plane className="w-6 h-6 rotate-45" />
                    </motion.div>
                    <motion.div
                        className="absolute bottom-1/4 right-1/4 text-blue-400"
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                    >
                        <Ship className="w-6 h-6" />
                    </motion.div>
                </div>

                <div className="relative z-10 flex flex-col h-full justify-between">
                    {/* Top Status Badge */}
                    <div className="flex justify-between items-start">
                        <div className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 shadow-inner shadow-white/5">
                            <Radio className="w-7 h-7 text-sky-400 animate-pulse" />
                        </div>
                        <div className="bg-emerald-500/10 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-emerald-500/20 backdrop-blur-md">
                            System Operational
                        </div>
                    </div>

                    {/* Main Text */}
                    <div className="mt-auto mb-10">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex items-center gap-3 mb-6"
                        >
                            <div className="h-px w-12 bg-sky-500"></div>
                            <span className="text-sky-400 uppercase tracking-widest text-sm font-semibold">Command Center</span>
                        </motion.div>

                        <motion.h1
                            className="text-6xl lg:text-7xl font-bold leading-none tracking-tighter mb-8"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            Resume <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400">Control.</span>
                        </motion.h1>

                        <motion.p
                            className="text-lg text-slate-400 max-w-sm leading-relaxed"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                        >
                            Access your mission-critical dashboard. Monitor fleets, approve manifests, and analyze global routes in real-time.
                        </motion.p>
                    </div>
                </div>
            </div>

            {/* Right Side: Login Form */}
            {/* On mobile: w-full, p-6. On desktop: w-1/2, p-12+ */}
            <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-white p-6 md:p-12 lg:p-24 relative overflow-y-auto">
                <div className="w-full max-w-md space-y-8">

                    {/* Header */}
                    <div className="text-center md:text-left">
                        <Link href="/" className="inline-flex items-center gap-2 group mb-8">
                            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A] flex items-center justify-center text-white group-hover:rotate-12 transition-transform shadow-lg shadow-blue-900/20">
                                <LayoutDashboard className="w-6 h-6" />
                            </div>
                            <span className="text-2xl font-black tracking-tighter text-[#1E3A8A] uppercase">Logi<span className="text-[#F59E0B]">Peace</span></span>
                        </Link>

                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">Welcome Back</h2>
                        <p className="text-slate-500">Enter your credentials to access the platform.</p>
                    </div>


                    {/* Error Message */}
                    {(error || authError) && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-start gap-3 text-red-600"
                        >
                            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                            <p className="text-sm font-medium">{error || authError}</p>
                        </motion.div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">

                        <div className="space-y-5">
                            <div className="relative group">
                                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Email Address</label>
                                <input
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@company.com"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-slate-900 placeholder:text-slate-400"
                                />
                            </div>

                            <div className="relative group">
                                <div className="flex justify-between items-center mb-2 ml-1">
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500">Password</label>
                                    <Link href="/forgot-password" className="text-xs font-bold text-[#1E3A8A] hover:underline">
                                        Forgot?
                                    </Link>
                                </div>
                                <input
                                    required
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-slate-900 placeholder:text-slate-400"
                                />
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A] cursor-pointer" />
                            <label htmlFor="remember" className="text-sm text-slate-600 font-medium cursor-pointer select-none">Keep me signed in on this device</label>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading || authLoading}
                            className="w-full py-4 bg-[#1E3A8A] text-white font-bold rounded-2xl transition-all shadow-xl shadow-blue-900/20 hover:bg-blue-900 hover:shadow-blue-900/40 hover:-translate-y-0.5 flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-70 disabled:hover:translate-y-0 text-sm uppercase tracking-widest"
                        >
                            {isLoading || authLoading ? (
                                "Verifying..."
                            ) : (
                                <>
                                    <span>Sign In</span>
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>

                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                            <div className="relative flex justify-center text-xs uppercase tracking-widest"><span className="bg-white px-4 text-slate-400 font-bold">Or continue with</span></div>
                        </div>

                        <button
                            type="button"
                            className="w-full py-3.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl transition-all hover:bg-slate-50 hover:border-slate-300 flex items-center justify-center gap-3 text-sm"
                        >
                            <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                            <span>Google Account</span>
                        </button>

                    </form>



                    <footer className="text-center">
                        <p className="text-slate-500 text-sm font-medium">
                            Don't have an account? <Link href="/signup" className="text-[#1E3A8A] font-bold hover:underline">Create one now</Link>
                        </p>
                    </footer>
                </div>
            </div>
        </main>
    );
}
