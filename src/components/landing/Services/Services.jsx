"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";

const services = [
    {
        title: "AI-Guarded Freight",
        subtitle: "Global Shipping with Active Remediation",
        description: "LogiPeace doesn't just ship; it guards. Our AI-Guarded Freight automatically detects shipping delays and re-routes cargo in real-time. Whether it's port congestion or carrier issues, we resolve it before you know.",
        image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        tag: "Guarded"
    },
    {
        title: "Predictive Operations",
        subtitle: "Intelligent Inventory Shield",
        description: "Our Smart Ops proactively manages supply chain shocks. We predict stockouts and warehouse bottlenecks, initiating auto-restock sequences and capacity adjustments to keep the Nigerian market moving.",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        tag: "Shield"
    },
    {
        title: "Fault-Tolerant Last Mile",
        subtitle: "Built for the Nigerian Landscape",
        description: "Lagos traffic or regional barriers? LogiPeace handles it. Our last-mile network is fault-tolerant, using predictive traffic modeling and local hub switching to ensure delivery peace of mind.",
        image: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        tag: "Peace"
    },
    {
        title: "Auto-Customs Clearance",
        subtitle: "Frictionless Border Resolution",
        description: "Eliminate the stress of Nigerian customs. Our platform auto-vets documentation and handles compliance disputes instantly, ensuring your international imports nunca face a standstill.",
        image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        tag: "Resolve"
    }
];

export default function Services() {
    const [activeIndex, setActiveIndex] = useState(0);
    const containerRef = useRef(null);

    // Scroll Logic to determine active card based on scroll position
    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current) return;

            const { top, height } = containerRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            const scrollDistance = height - viewportHeight;
            const scrolled = -top;

            if (scrolled < 0) {
                setActiveIndex(0);
                return;
            }

            if (scrolled >= scrollDistance) {
                setActiveIndex(services.length - 1);
                return;
            }

            const progress = scrolled / scrollDistance;
            const index = Math.min(
                Math.max(Math.floor(progress * services.length), 0),
                services.length - 1
            );

            setActiveIndex(index);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative bg-[#1E3A8A]"
            style={{ height: `${services.length * 100}vh` }}
        >
            {/* Sticky Container */}
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden py-24">

                {/* Background Marquee */}
                <div className="absolute top-10 left-0 w-full select-none z-0 pointer-events-none opacity-[0.05]">
                    <span className="block text-[15vw] font-bold text-transparent leading-none whitespace-nowrap"
                        style={{ WebkitTextStroke: '1px #ffffff' }}>
                        SERVICES
                    </span>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex flex-col justify-center h-full max-h-[1000px]">
                    {/* Section Header */}
                    <div className="text-center mb-8 lg:mb-12 shrink-0">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded text-[10px] font-bold tracking-widest uppercase text-slate-300 mb-6 backdrop-blur-sm border border-white/5">
                            <span className="w-4 h-4 rounded bg-white flex items-center justify-center text-black">
                                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
                            </span>
                            Our Best Services
                        </div>

                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight uppercase">
                            The Auto-Resolving Layer – <br />
                            <span className="text-slate-300">Shipping without the stressors.</span>
                        </h2>
                    </div>

                    {/* Active Service Card */}
                    <div className="flex-1 min-h-[600px] bg-black/20 rounded-3xl overflow-hidden border border-white/10 shadow-2xl relative">
                        {services.map((service, index) => (
                            <div
                                key={index}
                                className={`absolute inset-0 flex flex-col lg:flex-row transition-all duration-700 ease-in-out ${index === activeIndex
                                    ? 'opacity-100 z-10'
                                    : 'opacity-0 z-0 pointer-events-none'
                                    }`}
                            >
                                {/* Left Content */}
                                <div className={`flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center transition-all duration-700 delay-100 ${index === activeIndex ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                                    }`}>
                                    <div>
                                        <div className="inline-block px-3 py-1 bg-[#0D9488]/10 text-[#0D9488] text-[10px] font-bold tracking-widest uppercase rounded mb-6 border border-[#0D9488]/20">
                                            {service.tag}
                                        </div>
                                        <h3 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-4 uppercase leading-none">
                                            {service.title}
                                        </h3>
                                        <p className="text-slate-300 text-lg font-medium mb-8">
                                            {service.subtitle}
                                        </p>
                                        <p className="text-slate-200 leading-relaxed mb-10 text-sm max-w-md">
                                            {service.description}
                                        </p>

                                        <Link
                                            href="/signup"
                                            className="inline-flex items-center gap-3 px-6 py-3 border border-white/20 hover:border-white text-white text-xs font-bold tracking-widest uppercase rounded transition-colors group"
                                        >
                                            <span className="w-6 h-6 bg-[#0D9488] flex items-center justify-center rounded-sm group-hover:bg-[#0F766E] transition-colors">
                                                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" /></svg>
                                            </span>
                                            Request Resolution
                                        </Link>
                                    </div>
                                </div>

                                {/* Right Image */}
                                <div className="relative w-full lg:w-1/2 h-64 lg:h-auto overflow-hidden bg-slate-800">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] ${index === activeIndex ? 'scale-105' : 'scale-100'
                                            }`}
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-[#1E3A8A]/90 via-[#1E3A8A]/20 to-transparent" />
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Progress Indicators */}
                    <div className="flex justify-center gap-3 mt-8 shrink-0">
                        {services.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => {
                                    window.scrollTo({
                                        top: containerRef.current.offsetTop + (index * window.innerHeight),
                                        behavior: 'smooth'
                                    });
                                }}
                                className={`h-1.5 rounded-full transition-all duration-300 ${index === activeIndex ? 'w-12 bg-[#F59E0B]' : 'w-4 bg-white/20 hover:bg-white/40'
                                    }`}
                                aria-label={`Go to slide ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}