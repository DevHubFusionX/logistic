"use client";

import { useState } from "react";

const featureItems = [
    {
        title: "THE DISPUTE SHIELD",
        tags: ["AUTO-REMEDIATION", "DELAY RESOLUTION", "CARRIER SWITCHING", "FRUAD PROTECTION", "NIGERIAN ADAPTABILITY", "PEACE OF MIND"],
        description: "LogiPeace acts as your first line of defense. Our Dispute Shield automatically detects transit friction—whether it's clearing delays or carrier disputes—and initiates resolution protocols immediately, ensuring you never have to pick up the phone."
    },
    {
        title: "PREDICTIVE REMEDIATION",
        tags: ["AI PREDICTIONS", "BOTTLENECK AVOIDANCE", "DYNAMIC ROUTING", "TRAFFIC SHIELD", "FUEL OPTIMIZATION", "REAL-TIME FIXES"],
        description: "Don't just track your cargo—protect it. Our AI predicts logistics failures up to 24 hours in advance, automatically switching routes or carriers to bypass bottlenecks in the Nigerian supply chain before they impact your business."
    },
    {
        title: "LOGIPEACE HUB SYNC",
        tags: ["SMART SORTING", "LOCALIZED LOGISTICS", "LAGOS READY", "REGIONAL RELAY", "AUTO-DISPATCH", "LAST-MILE PEACE"],
        description: "Our hubs are more than just transit points—they are intelligent nodes. Every LogiPeace hub is synced to the auto-resolving layer, ensuring that local disruptions are handled at the source with zero manual intervention required."
    },
    {
        title: "TRANSPARENT RESOLUTION",
        tags: ["AUTO-RESOLVE TRACKING", "DISPUTE LOGS", "AI AGENT SUPPORT", "FINANCIAL PROTECTION", "TRUSTED BY 10K+", "TOTAL CONTROL"],
        description: "Traditional tracking tells you where your package is. LogiPeace tells you how it's being protected. View every resolution event in real-time, from auto-cleared customs to driver re-routing, all through one seamless dashboard."
    }
];

export default function Features() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="relative bg-white py-32 overflow-hidden">
            {/* Background Text */}
            <div className="absolute top-10 left-0 w-full overflow-hidden pointer-events-none select-none z-0 opacity-[0.03]">
                <div className="whitespace-nowrap animate-marquee flex">
                    <span className="text-[15vw] font-bold text-transparent leading-none mx-4" style={{ WebkitTextStroke: '1px #1E3A8A' }}>
                        FEATURES FEATURES FEATURES FEATURES
                    </span>
                    <span className="text-[15vw] font-bold text-transparent leading-none mx-4" style={{ WebkitTextStroke: '1px #1E3A8A' }}>
                        FEATURES FEATURES FEATURES FEATURES
                    </span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                {/* Header Section - Single Column */}
                <div className="mb-24">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-8">
                        <span className="w-4 h-4 rounded bg-[#0D9488] flex items-center justify-center text-white">
                            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                        </span>
                        Learn About LogiPeace
                    </div>

                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] max-w-5xl">
                        LOGIPEACE IS THE INVISIBLE SHIELD <br />
                        PROTECTING YOUR <span className="text-[#1E3A8A]">NIGERIAN SUPPLY CHAIN</span> WITH AUTO-RESOLUTION.
                    </h2>
                </div>

                {/* List Section - Single Column */}
                <div className="border-t border-slate-200">
                    {featureItems.map((item, index) => (
                        <div
                            key={index}
                            className="group border-b border-slate-200"
                        >
                            <div
                                className="flex flex-col md:flex-row items-start md:items-center justify-between py-12 cursor-pointer gap-8"
                                onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                            >
                                {/* Title */}
                                <h3 className={`text-2xl md:text-3xl font-bold uppercase transition-colors duration-300 w-full md:w-1/3 ${openIndex === index ? 'text-[#1E3A8A]' : 'text-slate-600 group-hover:text-[#1E3A8A]'}`}>
                                    {item.title}
                                </h3>

                                {/* Tags - Visible in row */}
                                <div className="hidden md:flex flex-wrap gap-x-4 gap-y-2 w-full md:w-1/2 justify-start">
                                    {item.tags.slice(0, 3).map((tag, idx) => (
                                        <span key={idx} className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                            {tag}
                                        </span>
                                    ))}
                                    {item.tags.length > 3 && (
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">...</span>
                                    )}
                                </div>

                                {/* Toggle */}
                                <div className="flex items-center justify-end w-full md:w-auto min-w-[120px]">
                                    <span className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${openIndex === index ? 'text-[#0D9488]' : 'text-slate-400'}`}>
                                        {openIndex === index ? 'Hide Status' : 'Show Mechanism'}
                                        <span className={`transform transition-transform duration-300 text-lg leading-none ${openIndex === index ? 'rotate-45' : ''}`}>+</span>
                                    </span>
                                </div>
                            </div>

                            {/* Expanded Content */}
                            <div
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-[500px] opacity-100 pb-12' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="md:pl-[33.33%]">
                                    <div className="flex flex-wrap gap-3 mb-6">
                                        {item.tags.map((tag, idx) => (
                                            <span key={idx} className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold uppercase tracking-wider rounded-sm border border-slate-100">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-slate-600 leading-relaxed text-lg font-light max-w-3xl">
                                        {item.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
