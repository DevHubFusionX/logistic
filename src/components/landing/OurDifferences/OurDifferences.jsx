"use client";

import { useState } from "react";

const differences = [
    {
        id: "01",
        title: "End-to-End Auto-Resolution",
        content: "Our integrated layer ensures seamless coordination at every stage. We don't just report delays; we fix them. Whether it's port congestion in Nigeria or carrier issues, our system resolves it autonomously."
    },
    {
        id: "02",
        title: "Time-Guaranteed Peace",
        content: "We value your continuity. Our precision AI monitoring and dynamic route optimization ensure your cargo arrives exactly when expected, bypassing logistical failures before they can impact your timeline."
    },
    {
        id: "03",
        title: "The Regulatory Shield",
        content: "Your cargo's compliance is auto-managed. We adhere to the strictest Nigerian safety standards and regulatory protocols, resolving documentation bottlenecks instantly for total border-crossing peace."
    },
    {
        id: "04",
        title: "24/7 Human+AI Guarding",
        content: "Logistics never sleeps, and our resolution layer is always active. Our dedicated team of Resolvers and advanced AI work round the clock to identify and fix issues instantly, keeping your operations frictionless."
    }
];

export default function OurDifferences() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="relative h-[800px] flex items-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/assets/our-differences-bg.png"
                    alt="Busy Shipping Port"
                    className="w-full h-full object-cover"
                />
                {/* Dark Overlay for contrast */}
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex justify-end">
                {/* Right Aligned Floating Card */}
                <div className="w-full max-w-lg bg-[#1E3A8A]/90 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl">

                    {/* Badge */}
                    <div className="mb-6">
                        <span className="bg-[#0D9488]/20 text-[#0D9488] border border-[#0D9488]/30 px-3 py-1 rounded text-[10px] font-bold tracking-widest uppercase">
                            ✨ The LogiPeace Difference
                        </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 leading-tight">
                        WHAT MAKES US SUPERIOR <br />
                        <span className="text-[#0D9488] text-2xl md:text-3xl">(AUTONOMOUS RESOLUTION)</span>
                    </h2>

                    {/* Accordion */}
                    <div className="space-y-4">
                        {differences.map((item, index) => (
                            <div
                                key={index}
                                className={`border-b border-white/10 pb-4 transition-all duration-300 ${openIndex === index ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                            >
                                <button
                                    onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
                                    className="w-full flex items-center justify-between text-left group py-2"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm font-bold text-slate-300 font-mono">{item.id}</span>
                                        <span className={`text-lg font-bold transition-colors ${openIndex === index ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                                            {item.title}
                                        </span>
                                    </div>
                                    <span className={`transform transition-transform duration-300 text-slate-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                    </span>
                                </button>

                                <div
                                    className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-40 mt-4' : 'max-h-0'}`}
                                >
                                    <p className="text-slate-300 text-sm leading-relaxed pl-10 pr-4">
                                        {item.content}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
