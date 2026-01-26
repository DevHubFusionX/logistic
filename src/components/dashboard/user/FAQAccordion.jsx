"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

/**
 * FAQAccordion Component
 * Expandable FAQ list
 */
export default function FAQAccordion({
    faqs = [],
    className = ""
}) {
    const [openIndex, setOpenIndex] = useState(null);

    // Default FAQs if not provided
    const defaultFaqs = [
        { q: "How do I track my shipment?", a: "Enter your 10-digit Shipment ID in the Tracking Center or click on any active shipment in your dashboard for real-time updates." },
        { q: "What is the standard delivery time?", a: "Standard land transport typically takes 3-5 business days. Express shipping is available for same-day or next-day delivery." },
        { q: "How can I cancel a booking?", a: "You can cancel any shipment that hasn't reached the 'Processed' stage from your Shipment History page." },
        { q: "Do you offer international shipping?", a: "Yes, we provide network coverage across North America, Europe, and Asia Pacific through our global logistics partners." },
    ];

    const items = faqs.length > 0 ? faqs : defaultFaqs;

    return (
        <div className={`bg-white rounded-2xl p-6 md:p-10 border border-slate-200 shadow-sm ${className}`}>
            <div className="flex items-center gap-3 mb-8 justify-center">
                <HelpCircle className="w-5 h-5 text-[#1E3A8A]" />
                <h3 className="text-sm font-bold text-[#1E3A8A] uppercase tracking-wider">
                    Frequently Asked Questions
                </h3>
            </div>

            <div className="space-y-3 max-w-3xl mx-auto">
                {items.map((faq, i) => (
                    <div
                        key={i}
                        className={`border rounded-xl overflow-hidden transition-all ${openIndex === i
                                ? 'border-[#0D9488] bg-[#0D9488]/5'
                                : 'border-slate-100 hover:border-slate-200'
                            }`}
                    >
                        <button
                            onClick={() => setOpenIndex(openIndex === i ? null : i)}
                            className="w-full px-6 py-4 flex items-center justify-between text-left"
                        >
                            <span className={`text-xs font-bold uppercase tracking-tight ${openIndex === i ? 'text-[#0D9488]' : 'text-slate-700'
                                }`}>
                                {faq.q}
                            </span>
                            <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${openIndex === i ? 'rotate-180 text-[#0D9488]' : 'text-slate-400'
                                }`} />
                        </button>

                        {openIndex === i && (
                            <div className="px-6 pb-6 animate-in slide-in-from-top-1 duration-200">
                                <p className="text-xs font-medium text-slate-600 leading-relaxed border-t border-[#0D9488]/10 pt-4">
                                    {faq.a}
                                </p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
