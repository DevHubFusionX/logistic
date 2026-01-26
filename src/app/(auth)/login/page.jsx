"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, Lock, LayoutDashboard, Radio, Plane, Ship, AlertCircle } from "lucide-react";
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
        <main className="min-h-screen flex flex-col md:flex-row bg-white font-sans antialiased selection:bg-[#0D9488] selection:text-white overflow-hidden">

            {/* Left Side: Control Tower / Radar Visuals */}
            <div className="w-full md:w-1/2 bg-[#020617] relative flex flex-col justify-between p-12 lg:p-20 text-white overflow-hidden">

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
                            className="text-5xl md:text-7xl font-bold leading-none tracking-tighter mb-8"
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
            <div className="flex-1 flex flex-col justify-center bg-white p-12 lg:p-24 relative overflow-y-auto">
                <div className="max-w-[440px] w-full mx-auto">

                    {/* Brand Name */}
                    <div className="mb-16">
                        <Link href="/" className="inline-flex items-center gap-2 group">
                            <div className="w-8 h-8 rounded-lg bg-[#1E3A8A] flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
                                <LayoutDashboard className="w-5 h-5" />
                            </div>
                            <span className="text-2xl font-extrabold tracking-tighter text-[#1E3A8A] uppercase">Logi<span className="text-[#F59E0B]">Peace</span></span>
                        </Link>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">Welcome Back, Captain.</h2>
                        <p className="text-slate-500 font-medium">
                            Please enter your credentials to access the terminal.
                        </p>
                    </div>

                    {/* Error Message */}
                    {(error || authError) && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-600">
                            <AlertCircle className="w-5 h-5 shrink-0" />
                            <p className="text-sm font-medium">{error || authError}</p>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-8">

                        <div className="space-y-6">
                            <div className="relative group">
                                <input
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder=" "
                                    className="peer w-full px-0 py-3 bg-transparent border-b-2 border-slate-200 focus:border-[#1E3A8A] outline-none transition-all font-medium text-lg text-slate-900 placeholder-transparent"
                                />
                                <label className="absolute left-0 top-3 text-slate-400 text-lg transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#1E3A8A] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-slate-400 peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest cursor-text">
                                    Logistics ID / Email
                                </label>
                            </div>

                            <div className="relative group">
                                <input
                                    required
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder=" "
                                    className="peer w-full px-0 py-3 bg-transparent border-b-2 border-slate-200 focus:border-[#1E3A8A] outline-none transition-all font-medium text-lg text-slate-900 placeholder-transparent"
                                />
                                <label className="absolute left-0 top-3 text-slate-400 text-lg transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-[#1E3A8A] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-widest peer-[:not(:placeholder-shown)]:-top-4 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-slate-400 peer-[:not(:placeholder-shown)]:font-bold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-widest cursor-text">
                                    Access Key / Password
                                </label>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="remember" className="w-4 h-4 rounded border-slate-300 text-[#1E3A8A] focus:ring-[#1E3A8A]" />
                                <label htmlFor="remember" className="text-sm text-slate-600 font-medium cursor-pointer">Keep me signed in</label>
                            </div>
                            <Link href="/forgot-password" className="text-sm font-bold text-[#1E3A8A] hover:underline">
                                Lost Key?
                            </Link>
                        </div>

                        <div className="pt-4 space-y-4">
                            <button
                                type="submit"
                                disabled={isLoading || authLoading}
                                className="w-full py-4 bg-[#1E3A8A] text-white font-bold rounded-xl transition-all shadow-xl hover:bg-blue-900 hover:shadow-blue-900/30 flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50 text-sm uppercase tracking-widest group"
                            >
                                {isLoading || authLoading ? "Verifying Credentials..." : "Access Terminal"}
                                {!(isLoading || authLoading) && <Shield className="w-5 h-5 group-hover:scale-110 transition-transform" />}
                            </button>

                            <button
                                type="button"
                                className="w-full py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl transition-all hover:bg-slate-50 flex items-center justify-center gap-3 text-sm"
                            >
                                <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="w-5 h-5" />
                                Sign in with Google
                            </button>
                        </div>
                    </form>

                    {/* Demo Login Buttons */}
                    <div className="mt-8 pt-8 border-t border-slate-100">
                        <p className="text-xs text-slate-400 text-center mb-4 uppercase tracking-widest font-bold">Quick Demo Access</p>
                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={() => handleDemoLogin("user")}
                                disabled={isLoading}
                                className="flex-1 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-emerald-100 transition-all disabled:opacity-50"
                            >
                                Login as User
                            </button>
                            <button
                                type="button"
                                onClick={() => handleDemoLogin("admin")}
                                disabled={isLoading}
                                className="flex-1 py-3 bg-purple-50 border border-purple-200 text-purple-700 font-bold rounded-xl text-xs uppercase tracking-wider hover:bg-purple-100 transition-all disabled:opacity-50"
                            >
                                Login as Admin
                            </button>
                        </div>
                    </div>

                    <footer className="mt-12 text-center">
                        <p className="text-slate-500 font-medium">
                            First time here? <Link href="/signup" className="text-[#1E3A8A] font-bold hover:underline">Initialize a new account</Link>
                        </p>
                    </footer>
                </div>
            </div>
        </main>
    );
}

