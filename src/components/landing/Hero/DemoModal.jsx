"use client";

import { useState, useEffect } from "react";

export default function DemoModal({ isOpen, onClose }) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        requirements: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            // Also handle any potential layout shift by keeping scrollbar width?
            // For now, simple overflow hidden is usually enough for most cases.
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log("Demo Request Submitted:", formData);
        setIsSubmitting(false);
        setIsSuccess(true);

        // Auto-close success message after 2 seconds
        setTimeout(() => {
            setIsSuccess(false);
            onClose();
            setFormData({ name: "", email: "", company: "", requirements: "" });
        }, 2500);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-slate-950/40 backdrop-blur-md"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] overflow-hidden animate-in fade-in zoom-in duration-500 ease-out">
                <div className="absolute top-8 right-8 z-10">
                    <button
                        onClick={onClose}
                        className="p-2 text-slate-300 hover:text-slate-600 transition-all hover:bg-slate-50 rounded-full"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-10 md:p-14">
                    {isSuccess ? (
                        <div className="text-center py-10 animate-in slide-in-from-bottom-4 duration-500">
                            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-4xl font-serif text-slate-900 mb-4">Cold Chain Activated!</h3>
                            <p className="text-lg text-slate-500 leading-relaxed">Our cold chain specialists will contact you within 24 hours to discuss your temperature-controlled logistics needs.</p>
                        </div>
                    ) : (
                        <>
                            <div className="mb-12">
                                <div className="inline-flex items-center gap-2 text-cyan-600 font-bold tracking-widest text-[10px] uppercase mb-4 px-3 py-1 bg-cyan-50 rounded-full">
                                    ❄️ Cold Chain Access
                                </div>
                                <h2 className="text-5xl font-serif text-slate-900 mb-4 tracking-tight leading-[1.1]">Keep Your Products <br />Perfectly Frozen.</h2>
                                <p className="text-slate-500 text-lg font-light">Custom temperature-controlled solutions for your cold storage needs.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                        <input
                                            required
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-300"
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Work Email</label>
                                        <input
                                            required
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-300"
                                            placeholder="you@company.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Company</label>
                                    <input
                                        required
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-600/5 focus:border-blue-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-300"
                                        placeholder="Organization name"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Temperature Requirements</label>
                                    <textarea
                                        name="requirements"
                                        value={formData.requirements}
                                        onChange={handleChange}
                                        rows="3"
                                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-cyan-600/5 focus:border-cyan-600 focus:bg-white transition-all text-slate-900 placeholder:text-slate-300 resize-none"
                                        placeholder="Describe your cold chain needs (temperature range, product type, volume)..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-5 bg-slate-900 text-white font-bold rounded-2xl hover:bg-cyan-600 transition-all shadow-xl shadow-cyan-900/10 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                                >
                                    <span className="relative z-10 flex items-center justify-center gap-3">
                                        {isSubmitting ? (
                                            <>
                                                <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Setting up cold chain...
                                            </>
                                        ) : (
                                            "Get Cold Chain Quote"
                                        )}
                                    </span>
                                </button>
                                <p className="text-center text-[10px] text-slate-400 font-medium">By clicking confirm, you agree to our privacy policy and terms.</p>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
