"use client";

import { useState } from "react";

const testimonials = [
    {
        id: 1,
        quote: "LogiPeace has completely transformed our supply chain. Their Auto-Resolution layer is a game-changer; we no longer have to worry about port delays in Nigeria. The system just handles it, and we get a notification when it's fixed.",
        author: "Alexandra Rodriguez",
        role: "CEO of Global Trade Solutions LLC",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
        id: 2,
        quote: "As a growing tech company, we needed more than just tracking—we needed protection. LogiPeace's Dispute Shield has saved our shipments multiple times. Their predictive alerts are incredibly accurate.",
        author: "Emily Johnson",
        role: "Operations Manager at FreshMart Foods",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
        id: 3,
        quote: "I've worked with many shipping companies, but LogiPeace is in a league of its own. The way they handle Nigerian customs autonomously is a massive relief. Highly recommended for any serious business!",
        author: "David Chen",
        role: "CEO of TechNest Solutions",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    },
    {
        id: 4,
        quote: "LogiPeace is the invisible partner we've always wanted. The fact that they can re-route shipments dynamically across Nigeria to avoid bottlenecks gives us true peace of mind. Exceptional technology.",
        author: "James Carter",
        role: "Head of Supply Chain at UrbanCraft Imports",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
    }
];

export default function Testimonials() {
    return (
        <section className="relative py-32 bg-[#1E3A8A] text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/20 rounded text-[10px] font-bold tracking-widest uppercase text-slate-300 mb-8 w-fit">
                            <span className="w-4 h-4 rounded bg-white flex items-center justify-center text-black">
                                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                            </span>
                            Testimonials
                        </div>
                        <h2 className="text-4xl md:text-6xl font-bold leading-tight uppercase">
                            Your Peace, Our Journey – <br />
                            <span className="text-slate-300">Delivering Resolution Worldwide.</span>
                        </h2>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex gap-4">
                        <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors group">
                            <span className="transform group-hover:-translate-x-1 transition-transform">←</span>
                        </button>
                        <button className="w-12 h-12 rounded-full bg-[#0D9488] border border-[#0D9488] flex items-center justify-center hover:bg-[#0F766E] transition-colors group">
                            <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                        </button>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((item) => (
                        <div key={item.id} className="bg-black/20 p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors group">
                            {/* Profile Image */}
                            <div className="mb-6">
                                <div className="p-1 rounded-full border border-white/10 w-fit">
                                    <img
                                        src={item.image}
                                        alt={item.author}
                                        className="w-16 h-16 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Quote */}
                            <p className="text-slate-300 text-sm leading-relaxed mb-8 h-40 overflow-hidden text-ellipsis">
                                "{item.quote}"
                            </p>

                            {/* Author Info */}
                            <div>
                                <h4 className="text-white font-bold text-lg mb-1">{item.author}</h4>
                                <p className="text-slate-400 text-xs uppercase tracking-wider">{item.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
