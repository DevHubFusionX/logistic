"use client";

import { Briefcase, MapPin, Clock, ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const jobs = [
    {
        title: "Senior AI Resolver",
        department: "Engineering",
        location: "Lagos / Remote",
        type: "Full-time"
    },
    {
        title: "Logistics Optimization Lead",
        department: "Operations",
        location: "Abuja",
        type: "Full-time"
    },
    {
        title: "Dispute Shield Analyst",
        department: "Trust & Safety",
        location: "Remote",
        type: "Contract"
    },
    {
        title: "Lagos Hub Sync Manager",
        department: "Infrastructure",
        location: "Lagos",
        type: "Full-time"
    }
];

export default function CareersPage() {
    return (
        <main className="min-h-screen bg-[#1E3A8A] text-white selection:bg-[#0D9488] selection:text-white pb-32">

            {/* Hero Section */}
            <section className="pt-32 pb-24 px-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#0D9488]/10 rounded-full blur-[120px] pointer-events-none" />

                <div className="max-w-[1400px] mx-auto relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold tracking-widest uppercase text-[#2DD4BF] mb-8 backdrop-blur-sm">
                            <Sparkles className="w-3 h-3" />
                            Join The Resolution
                        </div>
                        <h1 className="text-[12vw] leading-[0.8] font-black uppercase tracking-tighter mix-blend-overlay opacity-50 select-none absolute top-20 left-0 -z-10 pointer-events-none">
                            Careers
                        </h1>
                        <h1 className="text-5xl md:text-8xl font-serif font-medium leading-[1.1] mb-8">
                            Build the <span className="italic text-[#2DD4BF]">Future</span> <br />
                            of Peace.
                        </h1>
                        <p className="text-xl text-indigo-200 max-w-2xl leading-relaxed font-light">
                            We're looking for the brightest minds to help us scale the auto-resolving layer across Africa. If you crave autonomy and impact, you belong here.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Job Listings */}
            <section className="px-6">
                <div className="max-w-[1400px] mx-auto">
                    <div className="grid gap-4">
                        {jobs.map((job, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className="group relative bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-[#0D9488]/30 rounded-[32px] p-8 md:p-10 transition-all duration-300 cursor-pointer overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-[#0D9488]/0 via-[#0D9488]/5 to-[#0D9488]/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out" />

                                <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-bold text-[#2DD4BF] uppercase tracking-widest">{job.department}</span>
                                            <div className="w-1 h-1 rounded-full bg-white/20" />
                                            <span className="text-xs font-bold text-white/40 uppercase tracking-widest">{job.type}</span>
                                        </div>
                                        <h3 className="text-3xl md:text-4xl font-bold text-white group-hover:text-[#2DD4BF] transition-colors">
                                            {job.title}
                                        </h3>
                                        <div className="flex items-center gap-2 text-indigo-200/60 text-sm">
                                            <MapPin className="w-4 h-4" />
                                            <span>{job.location}</span>
                                        </div>
                                    </div>

                                    <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#0D9488] group-hover:border-[#0D9488] group-hover:scale-110 transition-all duration-300">
                                        <ArrowUpRight className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Custom CTA */}
            <section className="px-6 pt-32">
                <div className="max-w-[1400px] mx-auto bg-gradient-to-br from-[#0D9488] to-[#115E59] rounded-[48px] p-12 md:p-24 text-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-white mb-6">Don't see your role?</h2>
                        <p className="text-teal-100/80 mb-10 max-w-xl mx-auto text-lg">
                            We're always looking for talented Resolvers. Send us your CV and we'll reach out if there's a match.
                        </p>
                        <Link href="/contact" className="inline-flex items-center gap-2 py-4 px-10 bg-white text-[#0F766E] font-bold rounded-2xl uppercase tracking-widest text-xs hover:bg-teal-50 hover:scale-105 transition-all shadow-xl">
                            General Application
                            <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {/* Abstract Shapes */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/4" />
                </div>
            </section>
        </main>
    );
}
