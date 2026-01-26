"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import DemoModal from "./DemoModal";

export default function Hero() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className="relative min-h-screen flex flex-col justify-end pb-20 md:pb-32 px-6 overflow-hidden bg-[#1E3A8A]">

            {/* Background Image / Video Mock */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A] via-[#1E3A8A]/40 to-transparent z-10" />
                <div className="absolute inset-0 bg-black/20 z-0" /> {/* Dimmer */}
                <motion.img
                    src="https://images.unsplash.com/photo-1621955964441-c173e01c135b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                    alt="Cinema Transport"
                    className="w-full h-full object-cover"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                />
            </div>

            {/* Main Content - Bottom Left */}
            <div className="relative z-20 max-w-[1400px] w-full mx-auto">
                <div className="max-w-4xl">
                    <motion.h1
                        className="text-[12vw] md:text-[8vw] font-serif font-medium leading-[0.9] text-white tracking-tight mb-8"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Don't wait for <br />
                        <span className="opacity-50">peace.</span> Build it.
                    </motion.h1>

                    <div className="flex flex-col md:flex-row items-start gap-8 md:gap-16">
                        <motion.p
                            className="text-lg md:text-xl text-indigo-100 max-w-md leading-relaxed font-light"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                        >
                            Where logistics meets autonomy. LogiPeace is the auto-resolving layer that fixes friction before it touches your bottom line.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                        >
                            <Link
                                href="/signup"
                                className="inline-flex items-center justify-center px-8 py-4 bg-white text-[#1E3A8A] font-bold rounded-full hover:bg-slate-200 transition-all text-sm uppercase tracking-widest min-w-[180px]"
                            >
                                Start Transacting
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Floating Widget - Bottom Right */}
            <motion.div
                className="absolute bottom-6 right-6 z-20 hidden md:block"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
            >
                <div
                    className="bg-black/30 backdrop-blur-md p-2 rounded-2xl border border-white/10 flex items-center gap-4 cursor-pointer hover:bg-black/40 transition-colors w-[280px]"
                    onClick={() => setIsModalOpen(true)}
                >
                    <div className="relative w-24 h-16 rounded-xl overflow-hidden bg-slate-800 shrink-0 group">
                        <img
                            src="https://images.unsplash.com/photo-1592838064575-70ed626d3a44?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                            alt="Logistics Detail"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                                <Play className="w-3 h-3 text-white fill-white" />
                            </div>
                        </div>
                    </div>
                    <div>
                        <span className="text-[10px] font-bold text-[#2DD4BF] uppercase tracking-wider block mb-1">System Demo</span>
                        <p className="text-xs text-white leading-tight opacity-80">See the auto-resolution layer in action.</p>
                    </div>
                </div>
            </motion.div>

            <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
}
