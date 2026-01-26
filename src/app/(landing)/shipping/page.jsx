"use client";

import { Package, Shield, Zap, CheckCircle2, ArrowRight, Truck, Globe, FileCheck, X } from "lucide-react";
import Link from "next/link";
import CTA from "@/components/landing/CTA/CTA";

const steps = [
    {
        number: "01",
        title: "Initialize Guarded Shipment",
        description: "Submit your shipment details through our dashboard. Our system immediately verifies documentation and identifies potential route friction.",
        icon: <Package className="w-8 h-8 text-[#0D9488]" />
    },
    {
        number: "02",
        title: "The LogiPeace Layer Activates",
        description: "Your cargo is wrapped in our digital resolution layer. AI monitoring begins 24/7 coverage across all Nigerian transit points.",
        icon: <Shield className="w-8 h-8 text-[#0D9488]" />
    },
    {
        number: "03",
        title: "Autonomous Resolution",
        description: "If a delay, traffic bottleneck, or dispute is detected, the layer resolves it instantly—rerouting or renegotiating without intervention.",
        icon: <Zap className="w-8 h-8 text-[#0D9488]" />
    },
    {
        number: "04",
        title: "Verified Delivery",
        description: "Your shipment reaches its destination with total peace. You receive a final resolution report detailing every 'invisible' fix performed.",
        icon: <CheckCircle2 className="w-8 h-8 text-[#0D9488]" />
    }
];

export default function ShippingProcessPage() {
    return (
        <main className="bg-white text-slate-900 pb-20">
            {/* Hero Section */}
            {/* Hero Section */}
            <section className="relative pt-32 pb-32 overflow-hidden bg-[#1E3A8A] text-white">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                        alt="Logistics Background"
                        className="w-full h-full object-cover opacity-20"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1E3A8A]/95 via-[#1E3A8A]/80 to-[#1E3A8A]/40" />
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}
                        <div className="space-y-8 relative z-20">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/10 rounded-full text-[11px] font-bold tracking-widest uppercase text-[#2DD4BF] backdrop-blur-md">
                                Logistics Simplified
                            </div>

                            <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight leading-[0.9] text-white">
                                Shipping that <br />
                                <span className="italic text-[#2DD4BF]">Delivers</span> Trust.
                            </h1>

                            <p className="text-xl text-slate-300 max-w-md leading-relaxed">
                                Experience the LogiPeace layer: AI-driven guardianship that autonomously smooths every mile of your cargo's journey.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/signup"
                                    className="px-8 py-4 bg-[#0D9488] hover:bg-[#0F766E] text-white font-medium rounded-full text-sm transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
                                >
                                    Get started today
                                </Link>
                            </div>
                        </div>

                        {/* Right Content - Circular Animation */}
                        <div className="relative h-[600px] flex items-center justify-center hidden lg:flex">
                            {/* Orbiting Icons Circle */}
                            <div className="relative w-[500px] h-[500px] flex items-center justify-center">
                                {/* Central Element */}
                                <div className="absolute inset-0 bg-[#2DD4BF]/20 rounded-full blur-3xl animate-pulse" />
                                <div className="w-32 h-32 bg-[#0D9488] rounded-full shadow-2xl flex items-center justify-center z-10 relative border-4 border-white/10">
                                    <Shield className="w-12 h-12 text-white" />
                                </div>

                                {/* Orbit Ring */}
                                <div className="absolute inset-0 border border-white/10 rounded-full" />

                                {/* Orbiting Icons */}
                                {[Package, Globe, Truck, Zap, CheckCircle2, FileCheck].map((Icon, i) => {
                                    const angle = (i * (360 / 6)) * (Math.PI / 180);
                                    const radius = 250; // Half of w-[500px]
                                    const x = (Math.cos(angle) * radius).toFixed(2); // Remove center offset as we translate from center
                                    const y = (Math.sin(angle) * radius).toFixed(2);

                                    return (
                                        <div
                                            key={i}
                                            className="absolute w-16 h-16 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center animate-in zoom-in duration-700 fill-mode-both"
                                            style={{
                                                top: '50%',
                                                left: '50%',
                                                transform: `translate(${x - 32}px, ${y - 32}px)`, // -32 to center the 64px (w-16) element
                                                marginBottom: '0',
                                                animationDelay: `${i * 100}ms`
                                            }}
                                        >
                                            <Icon className="w-6 h-6 text-[#1E3A8A]" />
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Comparison Section - The LogiPeace Difference */}
            <section className="py-32 px-6 bg-[#1E3A8A] relative overflow-hidden">
                {/* Background Elements */}
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#0D9488]/20 via-[#1E3A8A] to-[#1E3A8A] opacity-50" />

                <div className="max-w-6xl mx-auto relative z-10">
                    <div className="text-center mb-24">
                        <span className="text-[#0D9488] font-bold tracking-widest uppercase text-xs mb-4 block">The LogiPeace Difference</span>
                        <h2 className="text-4xl md:text-6xl font-serif text-white">
                            Why settle for <span className="text-slate-500 line-through decoration-[#0D9488]/50 decoration-4">chaos?</span>
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8 items-stretch relative">
                        {/* VS Badge (Desktop) */}
                        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-16 h-16 bg-white rounded-full items-center justify-center font-black text-[#1E3A8A] border-4 border-[#1E3A8A] shadow-xl">
                            VS
                        </div>

                        {/* Traditional Card */}
                        <div className="bg-white/5 border border-white/10 rounded-[40px] p-10 backdrop-blur-sm opacity-80 hover:opacity-100 transition-all duration-500">
                            <div className="flex items-center gap-4 mb-8 text-slate-400">
                                <div className="p-3 bg-white/5 rounded-2xl"><X className="w-6 h-6" /></div>
                                <h3 className="text-2xl font-bold">Traditional Logistics</h3>
                            </div>
                            <ul className="space-y-6 text-slate-400">
                                {[
                                    "Random police checkpoints costs",
                                    "Driver phones off / Untraceable",
                                    "Weeks to resolve disputes",
                                    "Unknown driver identity",
                                    "Hidden fees & 'road tax' surprises"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-lg">
                                        <div className="mt-1 min-w-6 w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center text-rose-500">
                                            <X className="w-4 h-4" />
                                        </div>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* LogiPeace Card */}
                        <div className="bg-[#0D9488] rounded-[40px] p-10 shadow-2xl transform md:-translate-y-6 border border-[#0D9488] relative overflow-hidden group">
                            {/* Glossy overlay */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="flex items-center gap-4 mb-8 text-white relative z-10">
                                <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md shadow-lg"><Shield className="w-6 h-6" /></div>
                                <h3 className="text-2xl font-bold">The LogiPeace Way</h3>
                            </div>
                            <ul className="space-y-6 relative z-10 text-white">
                                {[
                                    "Guaranteed passage (All levies pre-cleared)",
                                    "Instant AI dispute resolution",
                                    "Real-time satellite tracking",
                                    "Verified, vetted carriers only",
                                    "Pay only for successful delivery"
                                ].map((item, i) => (
                                    <li key={i} className="flex items-start gap-4 text-lg font-medium">
                                        <div className="mt-1 min-w-6 w-6 h-6 rounded-full bg-white text-[#0D9488] flex items-center justify-center shadow-sm">
                                            <CheckCircle2 className="w-4 h-4" />
                                        </div>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Network Visualization Section - Bento Grid */}
            <section className="py-24 px-6 border-y border-slate-100 bg-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-6 gap-6">

                    {/* Card 1: Title & Visual (Span 4) */}
                    <div className="lg:col-span-4 bg-[#1E3A8A] rounded-[48px] p-10 md:p-14 relative overflow-hidden flex flex-col justify-between min-h-[400px] group">
                        {/* Background */}
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center mix-blend-overlay opacity-20 transition-transform duration-1000 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A] via-transparent to-transparent" />

                        <div className="relative z-10">
                            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-tight text-white mb-6">
                                Engineered for <br />
                                <span className="text-[#2DD4BF]">Nigeria.</span>
                            </h2>
                            <p className="text-indigo-200/80 max-w-md text-lg">
                                Built locally for local complexities. Connected globally for your peace of mind.
                            </p>
                        </div>

                        {/* Floating Shield Status - Bottom Right */}
                        <div className="absolute bottom-8 right-8 z-10 bg-white/10 backdrop-blur-md border border-white/20 p-4 pr-6 rounded-2xl flex items-center gap-4 animate-in slide-in-from-bottom-4 duration-700">
                            <div className="w-12 h-12 bg-[#0D9488] rounded-full flex items-center justify-center shadow-lg">
                                <Shield className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h4 className="text-white font-bold text-sm uppercase tracking-wider">Shield Active</h4>
                                <p className="text-[#2DD4BF] text-xs font-mono">9,421 shipments guarded</p>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Regional Hub Sync (Span 2) */}
                    <div className="lg:col-span-2 bg-[#F8FAFC] border border-slate-100 rounded-[48px] p-10 flex flex-col justify-center hover:border-[#0D9488]/30 transition-colors group">
                        <div className="w-14 h-14 bg-[#0D9488]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <Globe className="w-7 h-7 text-[#0D9488]" />
                        </div>
                        <h4 className="font-bold text-xl uppercase tracking-wide text-[#1E3A8A] mb-3">Regional Hub Sync</h4>
                        <p className="text-slate-500 leading-relaxed">
                            Real-time coordination between state hubs ensures cargo never stops moving, even during local strikes or fuel shortages.
                        </p>
                    </div>

                    {/* Card 3: Pre-emptive Clearance (Span 3) */}
                    <div className="lg:col-span-3 bg-[#F8FAFC] border border-slate-100 rounded-[48px] p-10 flex flex-col justify-center hover:border-[#0D9488]/30 transition-colors group">
                        <div className="w-14 h-14 bg-[#0D9488]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <FileCheck className="w-7 h-7 text-[#0D9488]" />
                        </div>
                        <h4 className="font-bold text-xl uppercase tracking-wide text-[#1E3A8A] mb-3">Pre-emptive Clearance</h4>
                        <p className="text-slate-500 leading-relaxed max-w-md">
                            We auto-vet all state and federal levy documentation 24 hours before transit to avoid roadside standstills.
                        </p>
                    </div>

                    {/* Card 4: Carrier Security (Span 3) */}
                    <div className="lg:col-span-3 bg-[#F8FAFC] border border-slate-100 rounded-[48px] p-10 flex flex-col justify-center hover:border-[#0D9488]/30 transition-colors group">
                        <div className="w-14 h-14 bg-[#0D9488]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                            <Truck className="w-7 h-7 text-[#0D9488]" />
                        </div>
                        <h4 className="font-bold text-xl uppercase tracking-wide text-[#1E3A8A] mb-3">Carrier Security</h4>
                        <p className="text-slate-500 leading-relaxed max-w-md">
                            Autonomous vetting of driver telemetry ensures your goods are with the most reliable partners at all times.
                        </p>
                    </div>

                </div>
            </section>

            {/* CTA */}
            <CTA />
        </main>
    );
}
