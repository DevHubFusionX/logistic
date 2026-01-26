"use client";

import { useState } from "react";

const faqs = [
    {
        question: "What is the LogiPeace Auto-Resolution layer?",
        answer: "LogiPeace is more than tracking. It's an intelligent coordination layer that sits on top of your supply chain, automatically identifying and fixing delays, documentation errors, and transit bottlenecks before you even notice them."
    },
    {
        question: "How does the Dispute Shield protect my shipments?",
        answer: "The Dispute Shield uses AI to monitor every interaction in your shipment's journey. If a delay or carrier dispute is detected, the shield activates autonomous resolution protocols—re-routing or re-negotiating in real-time."
    },
    {
        question: "Is LogiPeace specifically optimized for Nigeria?",
        answer: "Absolutely. We've built LogiPeace to handle the unique complexities of the Nigerian landscape, from predictive traffic modeling in Lagos to handling regional clearing variations across the country."
    },
    {
        question: "Can I still manually track my shipments?",
        answer: "Yes, you have full visibility. Our dashboard shows you live positions, but it also provides a 'Resolution Log' showing every autonomous fix the LogiPeace layer has performed on your behalf."
    },
    {
        question: "How does the system handle customs clearance?",
        answer: "The LogiPeace layer auto-vets all documentation against current Nigerian regulations. If a compliance gap is found, the system resolves it instantly or alerts our local experts to fix it before your cargo hits the border."
    },
    {
        question: "What happens if a problem can't be auto-resolved?",
        answer: "In the rare event that the AI cannot conclude a resolution, it immediately escalates the case to our team of 'LogiPeace Resolvers' while providing you with an instant protective status update."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFaq = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-[#FAF9F6] text-slate-900 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <div className="mb-20">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-8">
                        <span className="w-4 h-4 rounded bg-slate-900 flex items-center justify-center text-white">
                            <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                        </span>
                        Frequently Asked Questions
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold uppercase leading-tight tracking-tight">
                        Still seeking peace? <br />
                        We're here to resolve it.
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1.8fr] gap-12 lg:gap-24 items-start">

                    {/* Left Column: Form */}
                    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100">
                        <h3 className="text-2xl font-bold mb-8 leading-tight">
                            Just fill out a form – we’re here to help with your questions!
                        </h3>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Name</label>
                                    <input
                                        type="text"
                                        className="w-full bg-[#F3F4F6] border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0D9488]/20 transition-all outline-none"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Phone</label>
                                    <input
                                        type="text"
                                        className="w-full bg-[#F3F4F6] border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0D9488]/20 transition-all outline-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email</label>
                                <input
                                    type="email"
                                    className="w-full bg-[#F3F4F6] border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0D9488]/20 transition-all outline-none"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Message</label>
                                <textarea
                                    rows="5"
                                    className="w-full bg-[#F3F4F6] border-none rounded-lg px-4 py-3 focus:ring-2 focus:ring-[#0D9488]/20 transition-all outline-none resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 bg-[#1E3A8A] text-white font-bold text-xs uppercase tracking-widest rounded-lg hover:bg-[#172554] transition-colors shadow-lg shadow-[#1E3A8A]/20"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Right Column: FAQs */}
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden"
                            >
                                <button
                                    onClick={() => toggleFaq(index)}
                                    className="w-full px-6 py-5 flex items-center justify-between text-left group transition-colors hover:bg-slate-50"
                                >
                                    <span className="text-sm md:text-base font-bold text-slate-700">
                                        {faq.question}
                                    </span>
                                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-45 bg-[#0D9488] text-white' : 'bg-slate-100 text-slate-400'}`}>
                                        <span className="text-xl font-light">+</span>
                                    </div>
                                </button>
                                <div
                                    className={`transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                                >
                                    <p className="px-6 pb-6 text-sm text-slate-500 leading-relaxed">
                                        {faq.answer}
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
