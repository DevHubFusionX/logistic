"use client";

import { Shield, Users, Target, Globe, Award, Heart } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import CTA from "@/components/landing/CTA/CTA";

export default function AboutPage() {
    return (
        <main className="bg-white">
            {/* Hero Section - Massive Editorial Type */}
            <section className="bg-[#1E3A8A] min-h-screen text-white relative overflow-hidden flex flex-col justify-center px-6 pt-24">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center" />
                </div>

                <div className="max-w-[1400px] mx-auto w-full relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <span className="text-[#0D9488] font-bold tracking-widest uppercase text-xs mb-8 block">About LogiPeace</span>
                        <h1 className="text-[12vw] leading-[0.85] font-black uppercase tracking-tighter">
                            The <br />
                            Invisible <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0D9488] to-white/50">Shield.</span>
                        </h1>
                    </motion.div>
                </div>

                <motion.div
                    className="absolute bottom-12 right-6 md:right-12 max-w-md text-right"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <p className="text-xl md:text-2xl text-indigo-200 font-light leading-relaxed">
                        We built the world's first <span className="text-white font-medium">auto-resolving layer</span> to fix friction before it hits your bottom line.
                    </p>
                </motion.div>
            </section>

            {/* Story Section - Asymmetric Collage */}
            <section className="py-32 px-6">
                <div className="max-w-[1400px] mx-auto">
                    <div className="grid lg:grid-cols-12 gap-12 items-center">
                        {/* Text Block */}
                        <div className="lg:col-span-5 space-y-12">
                            <h2 className="text-5xl md:text-7xl font-serif font-medium text-[#1E3A8A] leading-tight">
                                Fixing what they <br />
                                <span className="italic text-[#0D9488]">only track.</span>
                            </h2>
                            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                                <p>
                                    Traditional logistics companies tell you where your shipment is stuck. LogiPeace works behind the scenes to ensure it never gets stuck in the first place.
                                </p>
                                <p>
                                    By combining deep local expertise with advanced AI, we handle the hurdles of the Nigerian supply chain autonomously. No phone calls, no bribes, no delays.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-8 pt-8">
                                <div>
                                    <span className="text-5xl font-black text-[#1E3A8A] block mb-2">99.8%</span>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Resolution Rate</span>
                                </div>
                                <div>
                                    <span className="text-5xl font-black text-[#1E3A8A] block mb-2">24/7</span>
                                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Active Monitoring</span>
                                </div>
                            </div>
                        </div>

                        {/* Collage Images */}
                        <div className="lg:col-span-7 relative h-[600px] hidden lg:block">
                            <motion.div
                                className="absolute top-0 right-0 w-2/3 h-4/5 rounded-[40px] overflow-hidden bg-slate-200"
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.5 }}
                            >
                                <img src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" alt="Logistics Center" />
                            </motion.div>
                            <motion.div
                                className="absolute bottom-0 left-0 w-1/2 h-3/5 rounded-[40px] overflow-hidden bg-slate-300 border-[8px] border-white shadow-2xl"
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.5 }}
                            >
                                <img src="https://images.unsplash.com/photo-1621955964441-c173e01c135b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" className="w-full h-full object-cover" alt="Delivery Truck" />
                            </motion.div>
                            <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-[#0D9488] rounded-full mix-blend-multiply opacity-80 blur-2xl animate-pulse" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section - Mixed Bento Grid */}
            <section className="py-32 px-6 bg-[#F8FAFC]">
                <div className="max-w-[1400px] mx-auto">
                    <div className="mb-20">
                        <span className="text-[#0D9488] font-bold tracking-widest uppercase text-xs mb-4 block">Our Values</span>
                        <h2 className="text-4xl md:text-6xl font-black text-[#1E3A8A] uppercase tracking-tighter">Why we do it.</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]">
                        {/* Large Tile - White */}
                        <div className="md:col-span-2 md:row-span-2 bg-white rounded-[40px] p-10 flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-500 group">
                            <div>
                                <div className="w-14 h-14 bg-[#1E3A8A]/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                    <Heart className="w-7 h-7 text-[#1E3A8A]" />
                                </div>
                                <h3 className="text-3xl font-bold text-[#1E3A8A] mb-4">Aesthetic Peace</h3>
                                <p className="text-slate-500 leading-relaxed text-lg">
                                    Logistics shouldn't be stressful. We build systems that look beautiful and work invisibly, providing true peace of mind to business owners. We believe in the elegance of a problem solved before it happens.
                                </p>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mt-8">
                                <motion.div
                                    className="h-full bg-[#1E3A8A]"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: "100%" }}
                                    transition={{ duration: 1.5 }}
                                />
                            </div>
                        </div>

                        {/* Dark Tile - Navy */}
                        <div className="bg-[#1E3A8A] rounded-[40px] p-8 text-white flex flex-col justify-between hover:bg-[#172554] transition-colors md:col-span-1 lg:col-span-1">
                            <Target className="w-10 h-10 text-[#2DD4BF] mb-4" />
                            <div>
                                <h3 className="text-xl font-bold mb-2">Absolute Autonomy</h3>
                                <p className="text-indigo-200 text-sm">Zero manual intervention. We empower businesses by handling friction autonomously.</p>
                            </div>
                        </div>

                        {/* Accent Tile - Teal */}
                        <div className="bg-[#0D9488] rounded-[40px] p-8 text-white flex flex-col justify-between hover:bg-[#0F766E] transition-colors md:col-span-1 lg:col-span-1">
                            <Globe className="w-10 h-10 text-white mb-4" />
                            <div>
                                <h3 className="text-xl font-bold mb-2">Nigerian Focus</h3>
                                <p className="text-teal-100 text-sm">Built for the local landscape. Every algorithm accounts for specific local challenges.</p>
                            </div>
                        </div>

                        {/* Image Tile */}
                        <div className="md:col-span-2 lg:col-span-2 bg-slate-200 rounded-[40px] overflow-hidden relative group">
                            <img
                                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80"
                                alt="Team Meeting"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                            <div className="absolute bottom-8 left-8 text-white">
                                <h3 className="text-2xl font-bold">The Team Behind the Shield</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <CTA />
        </main>
    );
}
