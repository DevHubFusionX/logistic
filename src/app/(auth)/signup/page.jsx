"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, Truck, Globe, Loader2, AlertCircle, Mail, ArrowRight } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
    const router = useRouter();
    const { register, loading: authLoading, error: authError } = useAuth();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [isVerificationSent, setIsVerificationSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            const result = await register({
                email,
                password,
                firstName,
                lastName
            });

            if (result.success) {
                if (result.data?.verificationRequired) {
                    setIsVerificationSent(true);
                } else {
                    router.push("/login?signup=success");
                }
            } else {
                setError(result.error || "Registration failed. Please try again.");
            }
        } catch (err) {
            setError("An unexpected error occurred. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex bg-slate-50 font-sans antialiased selection:bg-[#0D9488] selection:text-white overflow-hidden">

            {/* Left Side: Logistics Flow Visuals (HIDDEN ON MOBILE) */}
            <div className="hidden md:flex w-1/2 bg-[#0F172A] relative flex-col justify-between p-12 lg:p-20 text-white overflow-hidden">
                <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
                </div>

                <div className="absolute inset-0 pointer-events-none">
                    <svg width="100%" height="100%" viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-40">
                        <motion.path
                            d="M-50 400 Q 200 300 400 400 T 850 400"
                            stroke="#38BDF8"
                            strokeWidth="2"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 3, ease: "linear", repeat: Infinity }}
                        />
                        <motion.path
                            d="M-50 600 Q 300 700 600 500 T 850 200"
                            stroke="#818CF8"
                            strokeWidth="2"
                            fill="none"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 4, ease: "linear", repeat: Infinity, delay: 1 }}
                        />
                    </svg>
                </div>

                <div className="relative z-10 flex flex-col gap-16 h-full justify-center">
                    <div className="relative h-64 w-full">
                        <motion.div
                            className="absolute top-0 right-10 bg-white/10 backdrop-blur-lg border border-white/10 p-4 rounded-2xl flex items-center gap-4 w-64"
                            initial={{ x: 100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="p-3 bg-blue-500/20 rounded-xl"><Globe className="w-6 h-6 text-blue-400" /></div>
                            <div>
                                <div className="text-xs text-blue-200 uppercase tracking-wider font-semibold">Global Reach</div>
                                <div className="text-lg font-bold">140+ Countries</div>
                            </div>
                        </motion.div>
                        <motion.div
                            className="absolute top-24 left-0 bg-white/10 backdrop-blur-lg border border-white/10 p-4 rounded-2xl flex items-center gap-4 w-64"
                            initial={{ x: -100, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="p-3 bg-teal-500/20 rounded-xl"><Truck className="w-6 h-6 text-teal-400" /></div>
                            <div>
                                <div className="text-xs text-teal-200 uppercase tracking-wider font-semibold">Fleet Status</div>
                                <div className="text-lg font-bold">All Systems Go</div>
                            </div>
                        </motion.div>
                    </div>
                    <div>
                        <motion.h1
                            className="text-6xl font-extrabold leading-tight tracking-tight mb-6"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                        >
                            Orchestrate <br />Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">Supply Chain.</span>
                        </motion.h1>
                        <motion.p
                            className="text-lg text-slate-400 max-w-md leading-relaxed"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                        >
                            Join the network that moves the world. Real-time visibility, automated dispatch, and seamless global logistics.
                        </motion.p>
                    </div>
                </div>
            </div>

            {/* Right Side: Form Section or Success Message */}
            <div className="w-full md:w-1/2 flex flex-col justify-center items-center bg-white p-6 md:p-12 lg:p-24 relative overflow-y-auto">
                <div className="w-full max-w-lg">

                    {isVerificationSent ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-8"
                        >
                            <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm border border-emerald-100">
                                <Mail className="w-10 h-10" />
                            </div>
                            <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Check your Inbox</h2>
                            <p className="text-slate-500 text-sm font-medium leading-relaxed mb-10">
                                We've sent a verification link to <span className="text-slate-900 font-bold underline decoration-[#b3a2f2]">{email}</span>. Click the link to activate your logistics node.
                            </p>
                            <div className="space-y-4">
                                <button
                                    onClick={() => router.push("/login")}
                                    className="w-full py-4 bg-[#1E3A8A] text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-blue-900 transition-all shadow-lg"
                                >
                                    Return to Login
                                </button>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">
                                    Didn't receive it? <button className="text-[#b3a2f2] hover:underline" onClick={() => setIsVerificationSent(false)}>Try again</button>
                                </p>
                            </div>
                        </motion.div>
                    ) : (
                        <>
                            <div className="text-center md:text-left mb-10">
                                <Link href="/" className="inline-flex items-center gap-2 mb-8">
                                    <span className="text-2xl font-extrabold tracking-tighter text-[#1E3A8A] uppercase">Logi<span className="text-[#F59E0B]">Peace</span></span>
                                </Link>
                                <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Create Account</h2>
                                <p className="text-slate-500 text-sm font-medium">Join thousands of companies optimizing their supply chain.</p>
                            </div>

                            {(error || authError) && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="mb-8 p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center gap-3 text-red-600"
                                >
                                    <AlertCircle className="w-5 h-5 shrink-0" />
                                    <p className="text-sm font-bold uppercase tracking-tight">{error || authError}</p>
                                </motion.div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="relative group">
                                        <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">First Name</label>
                                        <input
                                            required
                                            type="text"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                            placeholder="John"
                                            className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-blue-500/10 transition-all font-bold text-slate-800"
                                        />
                                    </div>
                                    <div className="relative group">
                                        <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Last Name</label>
                                        <input
                                            required
                                            type="text"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                            placeholder="Doe"
                                            className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-blue-500/10 transition-all font-bold text-slate-800"
                                        />
                                    </div>
                                </div>

                                <div className="relative group">
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Work Email</label>
                                    <input
                                        required
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="john@company.com"
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-blue-500/10 transition-all font-bold text-slate-800"
                                    />
                                </div>

                                <div className="relative group">
                                    <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 ml-1">Password</label>
                                    <input
                                        required
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-[#1E3A8A] focus:ring-4 focus:ring-blue-500/10 transition-all font-bold text-slate-800"
                                    />
                                </div>

                                <div className="flex items-center gap-3 py-2">
                                    <input type="checkbox" id="terms" className="w-5 h-5 rounded-[6px] border-slate-300 text-[#1E3A8A] focus:ring-[#b3a2f2] cursor-pointer" required />
                                    <label htmlFor="terms" className="text-[10px] text-slate-500 font-bold uppercase tracking-tight select-none cursor-pointer">
                                        I agree to the <Link href="/terms" className="text-[#1E3A8A] hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-[#1E3A8A] hover:underline">Privacy Policy</Link>.
                                    </label>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading || authLoading}
                                    className="w-full py-5 bg-[#0F172A] text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl hover:bg-black flex items-center justify-center gap-3 active:scale-[0.98] disabled:opacity-50"
                                >
                                    {isLoading || authLoading ? (
                                        <>
                                            <Loader2 className="w-5 h-5 animate-spin" />
                                            <span>Creating Account...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Launch Platform</span>
                                            <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </form>
                            <div className="mt-8 text-center">
                                <p className="text-slate-500 text-sm font-medium">Already have an account? <Link href="/login" className="text-[#1E3A8A] font-bold hover:underline">Log in</Link></p>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </main>
    );
}
