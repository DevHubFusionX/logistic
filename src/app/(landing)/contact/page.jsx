"use client";

import { Mail, Phone, MapPin, Send, MessageSquare, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#1E3A8A] pt-32 pb-20 px-6 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-[#0D9488]/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-start">
                    {/* Left: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold tracking-widest uppercase text-[#2DD4BF] mb-8 backdrop-blur-md">
                            Talk To Resolvers
                        </div>
                        <h1 className="text-6xl md:text-8xl font-serif font-medium leading-[0.9] mb-8 text-white">
                            Need <br />
                            <span className="italic text-[#2DD4BF]">Resolution?</span>
                        </h1>
                        <p className="text-indigo-200 text-lg max-w-lg leading-relaxed mb-12 font-light">
                            Our team of Resolvers is available 24/7 to handle any manually escalated disputes or to help you deploy the LogiPeace layer across your entire supply chain.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: Mail, label: "Email Us", value: "resolve@logipeace.com" },
                                { icon: Phone, label: "Call Us", value: "+234 800 LOGIPEACE" },
                                { icon: MapPin, label: "Visit Hub", value: "VI, Lagos, Nigeria" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-6 group p-4 border border-transparent hover:border-white/10 hover:bg-white/5 rounded-2xl transition-all cursor-pointer">
                                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#2DD4BF] group-hover:bg-[#0D9488] group-hover:text-white transition-all">
                                        <item.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1 group-hover:text-white/60 transition-colors">{item.label}</span>
                                        <h3 className="text-white font-bold text-lg">{item.value}</h3>
                                    </div>
                                    <ArrowRight className="w-5 h-5 text-white/20 ml-auto opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="bg-white/5 border border-white/10 rounded-[40px] p-8 md:p-12 relative overflow-hidden backdrop-blur-2xl shadow-2xl"
                    >
                        <form className="space-y-8 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 ml-1">Your Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-[#1E3A8A]/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-all placeholder:text-indigo-200/30"
                                        placeholder="Tobi Ade"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 ml-1">Your Email</label>
                                    <input
                                        type="email"
                                        className="w-full bg-[#1E3A8A]/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-all placeholder:text-indigo-200/30"
                                        placeholder="tobi@company.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 ml-1">Subject</label>
                                <div className="relative">
                                    <select className="w-full bg-[#1E3A8A]/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-all appearance-none cursor-pointer">
                                        <option className="bg-[#0B1120]">General Inquiry</option>
                                        <option className="bg-[#0B1120]">Dispute Resolution</option>
                                        <option className="bg-[#0B1120]">Corporate Solutions</option>
                                    </select>
                                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-white/50">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 ml-1">Your Message</label>
                                <textarea
                                    rows="5"
                                    className="w-full bg-[#1E3A8A]/40 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-all placeholder:text-indigo-200/30 resize-none"
                                    placeholder="Tell us what needs resolving..."
                                ></textarea>
                            </div>

                            <button className="w-full py-5 bg-[#0D9488] text-white font-bold rounded-2xl transition-all shadow-xl shadow-[#0D9488]/20 hover:bg-[#0F766E] flex items-center justify-center gap-3 active:scale-[0.98] group">
                                <Send className="w-5 h-5 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                                <span className="uppercase tracking-[0.2em] text-xs">Send Message</span>
                            </button>
                        </form>

                        <div className="mt-12 pt-12 border-t border-white/5 flex items-center justify-center gap-4 text-indigo-200/60">
                            <MessageSquare className="w-5 h-5" />
                            <span className="text-xs font-bold uppercase tracking-widest">Live Chat Active</span>
                            <div className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
