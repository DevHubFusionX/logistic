"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
    {
        id: 1,
        title: "Request a Guarded Shipment",
        description: "Deploy your cargo with the LogiPeace layer. Simply request a quote or book online. Our AI instantly vets the route, identifies potential Nigerian transit risks, and sets up your Dispute Shield for the journey ahead.",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "AI Monitoring & Threat Detection",
        description: "As soon as your shipment is live, the LogiPeace layer begins active monitoring. We track every variable—from port congestion to local traffic patterns—detecting potential delays hours before they occur.",
        image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaad21?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Autonomous Resolution",
        description: "When a delay is detected, LogiPeace doesn't just alert you—it fixes it. Our system autonomously re-routes shipments, switches carriers, or clears documentation bottlenecks, ensuring your logistics stay peaceful.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Verified Delivery Peace",
        description: "Witness the resolution in real-time. Your cargo arrives on schedule, accompanied by a full resolution log. Experience the satisfaction of a supply chain that fixes itself, every single time.",
        image: "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

export default function HowItWorks() {
    const [activeStep, setActiveStep] = useState(0);

    // Auto-switch steps every 5 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveStep((prev) => (prev + 1) % steps.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="py-24 bg-[#F9F9F9]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left Column */}
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-8">
                            <span className="w-4 h-4 rounded bg-indigo-600 flex items-center justify-center text-white">
                                <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            </span>
                            How We Work
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight uppercase mb-12">
                            A System That Fixes Itself— <br />
                            <span className="text-indigo-600">Clearly and Effortlessly.</span>
                        </h2>

                        {/* Step Tabs */}
                        <div className="flex gap-4">
                            {steps.map((step, index) => (
                                <div key={step.id} className="relative">
                                    <button
                                        onClick={() => setActiveStep(index)}
                                        className={`relative w-14 h-14 rounded-lg flex items-center justify-center text-xl font-bold transition-all overflow-hidden ${activeStep === index
                                            ? "bg-indigo-600 text-white shadow-lg scale-110"
                                            : "bg-white text-slate-400 hover:bg-slate-100 border border-slate-200"
                                            }`}
                                    >
                                        <span className="relative z-10">{step.id}</span>
                                        {activeStep === index && (
                                            <motion.div
                                                layoutId="activeTab"
                                                className="absolute inset-0 bg-indigo-600"
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            />
                                        )}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 h-[500px] flex flex-col">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeStep}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.5 }}
                                className="flex flex-col h-full"
                            >
                                {/* Image Card */}
                                <div className="relative rounded-xl overflow-hidden mb-8 h-[350px] shrink-0">
                                    <img
                                        src={steps[activeStep].image}
                                        alt={steps[activeStep].title}
                                        className="w-full h-full object-cover"
                                    />
                                    {/* Overlay Title */}
                                    <div className="absolute bottom-6 left-6 right-6">
                                        <div className="bg-black/80 backdrop-blur-sm px-6 py-4 rounded-xl border border-white/10 text-white">
                                            <span className="text-slate-400 text-sm font-medium">Step {steps[activeStep].id} |</span>
                                            <span className="ml-2 font-bold">{steps[activeStep].title}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="px-4 pb-4">
                                    <p className="text-slate-500 leading-relaxed text-lg">
                                        {steps[activeStep].description}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                </div>
            </div>
        </section>
    );
}
