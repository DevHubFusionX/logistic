"use client";

import { Shield, Zap, Truck, FileCheck, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import CTA from "@/components/landing/CTA/CTA";

const solutions = [
    {
        id: "guarded",
        title: "AI-Guarded Freight",
        description: "LogiPeace doesn't just ship; it guards. Our AI-Guarded Freight automatically detects shipping delays and re-routes cargo in real-time. Whether it's port congestion or carrier issues, we resolve it before you know.",
        icon: <Shield className="w-8 h-8 text-white" />,
        color: "bg-[#1E3A8A]", // Navy
        features: ["Real-time delay detection", "Autonomous re-routing", "Carrier dispute resolution", "Global port monitoring"],
        img: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "predictive",
        title: "Predictive Operations",
        description: "Our Smart Ops proactively manages supply chain shocks. We predict stockouts and warehouse bottlenecks, initiating auto-restock sequences and capacity adjustments to keep the Nigerian market moving.",
        icon: <Zap className="w-8 h-8 text-white" />,
        color: "bg-[#0D9488]", // Teal
        features: ["Inventory leak prediction", "Automated re-stocking", "Warehouse capacity optimization", "Supply chain stress-tests"],
        img: "https://images.unsplash.com/photo-1553413077-190dd305871c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "last-mile",
        title: "Fault-Tolerant Last Mile",
        description: "Lagos traffic or regional barriers? LogiPeace handles it. Our last-mile network is fault-tolerant, using predictive traffic modeling and local hub switching to ensure delivery peace of mind.",
        icon: <Truck className="w-8 h-8 text-white" />,
        color: "bg-[#1E3A8A]", // Navy
        features: ["Predictive traffic bypassing", "Local hub dynamic switching", "Real-time driver re-assignment", "Delivery success guarantee"],
        img: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    },
    {
        id: "customs",
        title: "Auto-Customs Clearance",
        description: "Eliminate the stress of Nigerian customs. Our platform auto-vets documentation and handles compliance disputes instantly, ensuring your international imports never face a standstill.",
        icon: <FileCheck className="w-8 h-8 text-white" />,
        color: "bg-[#0D9488]", // Teal
        features: ["Digital document vetting", "Automated compliance filing", "Inter-agency dispute resolution", "HS code auto-classification"],
        img: "https://images.unsplash.com/photo-1566576912906-25317e0502a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
    }
];

export default function SolutionsPage() {
    return (
        <main className="bg-white">
            {/* Hero Section */}
            <section className="bg-[#1E3A8A] pt-40 pb-32 px-6 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10" />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#1E3A8A]/80 to-[#1E3A8A]" />
                </div>

                <div className="max-w-4xl mx-auto relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-[11px] font-bold tracking-widest uppercase text-[#2DD4BF] backdrop-blur-md mb-8">
                        The LogiPeace Layer
                    </div>
                    <h1 className="text-5xl md:text-7xl font-serif font-medium leading-tight mb-8">
                        The Layer That <br />
                        <span className="italic text-[#2DD4BF]">Resolves</span> Everything
                    </h1>
                    <p className="text-xl text-indigo-200 max-w-2xl mx-auto leading-relaxed">
                        LogiPeace is more than a logistics company. We are a technical coordination layer that sits on top of your supply chain to ensure absolute peace through auto-resolution.
                    </p>
                </div>
            </section>

            {/* Alternating Solutions Sections */}
            <div className="flex flex-col">
                {solutions.map((sol, index) => (
                    <section
                        key={sol.id}
                        className={`py-24 px-6 ${index % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}`}
                    >
                        <div className="max-w-7xl mx-auto">
                            <motion.div
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.8 }}
                                className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                            >
                                {/* Text Content */}
                                <div className="flex-1 space-y-8">
                                    <div className={`w-16 h-16 ${sol.color} rounded-2xl flex items-center justify-center shadow-xl rotate-3`}>
                                        {sol.icon}
                                    </div>

                                    <h2 className="text-3xl md:text-5xl font-serif font-medium text-[#1E3A8A]">
                                        {sol.title}
                                    </h2>

                                    <p className="text-lg text-slate-600 leading-relaxed font-light">
                                        {sol.description}
                                    </p>

                                    <div className="grid sm:grid-cols-2 gap-4 pt-4">
                                        {sol.features.map((feature, i) => (
                                            <div key={i} className="flex items-center gap-3">
                                                <div className="w-5 h-5 rounded-full bg-[#0D9488]/10 flex items-center justify-center shrink-0">
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />
                                                </div>
                                                <span className="text-sm font-semibold text-slate-700">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Visual Side */}
                                <div className="flex-1 w-full relative">
                                    <div className={`aspect-[4/3] rounded-[48px] overflow-hidden shadow-2xl relative z-10 ${index % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}>
                                        <div className="absolute inset-0 bg-slate-900/10 mix-blend-multiply z-10" />
                                        <img
                                            src={sol.img}
                                            alt={sol.title}
                                            className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                        />
                                    </div>
                                    {/* Decorative Blob */}
                                    <div className={`absolute -z-0 w-full h-full ${sol.color} opacity-5 rounded-[48px] top-6 ${index % 2 === 0 ? 'left-6 rotate-2' : 'right-6 -rotate-2'}`} />
                                </div>
                            </motion.div>
                        </div>
                    </section>
                ))}
            </div>

            {/* CTA */}
            <CTA />
        </main>
    );
}
