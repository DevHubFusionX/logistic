"use client";

import { useState } from "react";
import {
    Search,
    MessageCircle,
    Phone,
    Mail,
    ChevronDown,
    HelpCircle,
    FileText,
    ArrowRight,
    LifeBuoy
} from "lucide-react";

export default function SupportPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [openFaq, setOpenFaq] = useState(null);

    const faqs = [
        { q: "How do I track my shipment?", a: "Enter your 10-digit Shipment ID in the Tracking Center or click on any active shipment in your dashboard for real-time updates." },
        { q: "What is the standard delivery time?", a: "Standard land transport typically takes 3-5 business days. Express shipping is available for same-day or next-day delivery." },
        { q: "How can I cancel a booking?", a: "You can cancel any shipment that hasn't reached the 'Processed' stage from your Shipment History page." },
        { q: "Do you offer international shipping?", a: "Yes, we provide network coverage across North America, Europe, and Asia Pacific through our global logistics partners." },
    ];

    const contactChannels = [
        { title: "Live Chat", desc: "Speak with us now", time: "2 min avg", icon: MessageCircle },
        { title: "Call Hub", desc: "+1 (800) LOG-SWIFT", time: "Available 24/7", icon: Phone },
        { title: "Email Support", desc: "support@loadswift.com", time: "24h response", icon: Mail },
    ];

    return (
        <div className="max-w-[1200px] mx-auto space-y-12 pb-24 px-4 md:px-8 animate-in fade-in duration-700 relative">

            {/* Background Accent Gradients */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#b3a2f2]/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#b3a2f2]/5 rounded-full blur-[120px] pointer-events-none" />

            {/* Header */}
            <div className="text-center space-y-4 pt-10 relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#b3a2f2]/10 border border-[#b3a2f2]/30 rounded-full text-[10px] font-black tracking-[0.2em] uppercase text-[#7c66dc] backdrop-blur-md mb-2">
                    24/7 Assistance
                </div>
                <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase">Support <span className="text-[#b3a2f2]">Center</span></h1>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] max-w-xl mx-auto leading-relaxed">Dedicated concierge for your global logistics operations</p>
            </div>

            {/* Search Help */}
            <div className="relative max-w-2xl mx-auto z-10 group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#b3a2f2] to-[#8a76e5] rounded-[24px] blur opacity-5 group-focus-within:opacity-20 transition duration-500" />
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-[#b3a2f2] transition-colors" />
                <input
                    type="text"
                    placeholder="Search for logistics answers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="relative w-full bg-white border border-slate-200 rounded-[22px] pl-16 pr-6 py-6 text-sm font-bold text-slate-700 shadow-sm focus:border-[#b3a2f2] focus:ring-4 focus:ring-[#b3a2f2]/10 outline-none transition-all placeholder:text-slate-400"
                />
            </div>

            {/* Quick Contact Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 relative z-10">
                {contactChannels.map((ch, i) => (
                    <div key={i} className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:translate-y-[-8px] hover:shadow-2xl hover:shadow-[#b3a2f2]/10 transition-all duration-500 group cursor-pointer flex flex-col items-center text-center">
                        <div className="w-16 h-16 bg-slate-50 text-[#b3a2f2] rounded-[24px] flex items-center justify-center mb-6 group-hover:bg-[#b3a2f2] group-hover:text-white transition-all duration-500 shadow-sm border border-slate-100">
                            <ch.icon className="w-8 h-8" />
                        </div>
                        <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest leading-none">{ch.title}</h3>
                        <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-widest">{ch.desc}</p>
                        <span className="mt-8 text-[9px] font-black text-[#7c66dc] bg-[#b3a2f2]/5 px-4 py-2 rounded-full uppercase tracking-widest border border-[#b3a2f2]/10">{ch.time}</span>
                    </div>
                ))}
            </div>

            {/* FAQ Section */}
            <div className="bg-white rounded-[40px] p-10 md:p-14 border border-slate-100 shadow-sm relative z-10 overflow-hidden group">
                <div className="flex flex-col items-center gap-4 mb-14 text-center">
                    <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-[#b3a2f2] border border-slate-100 mb-2">
                        <HelpCircle className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase">Knowledge Base</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Commonly Encountered Queries</p>
                </div>

                <div className="space-y-4 max-w-4xl mx-auto">
                    {faqs.map((faq, i) => (
                        <div key={i} className={`rounded-[28px] overflow-hidden transition-all duration-500 ${openFaq === i ? 'bg-[#b3a2f2]/5 border border-[#b3a2f2]/20 shadow-xl shadow-[#b3a2f2]/5' : 'bg-slate-50/50 border border-slate-100 hover:bg-slate-50'}`}>
                            <button
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                className="w-full px-8 py-6 flex items-center justify-between text-left"
                            >
                                <span className={`text-xs font-black uppercase tracking-widest ${openFaq === i ? 'text-[#7c66dc]' : 'text-slate-700'}`}>{faq.q}</span>
                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${openFaq === i ? 'bg-[#b3a2f2] text-white rotate-180' : 'bg-white text-slate-300 shadow-sm'}`}>
                                    <ChevronDown size={14} />
                                </div>
                            </button>

                            {openFaq === i && (
                                <div className="px-10 pb-8 animate-in slide-in-from-top-2 duration-300">
                                    <p className="text-xs font-bold text-slate-500 leading-relaxed border-t border-[#b3a2f2]/20 pt-6 uppercase tracking-tight">{faq.a}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="absolute bottom-[-10%] right-[-5%] w-64 h-64 bg-[#b3a2f2]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#b3a2f2]/10 transition-colors" />
            </div>

            {/* Footer Resource Card */}
            <div className="bg-gradient-to-br from-[#b3a2f2] to-[#8a76e5] rounded-[48px] p-12 md:p-16 text-white text-center relative overflow-hidden shadow-2xl shadow-[#b3a2f2]/20 z-10 transition-transform duration-700 hover:scale-[1.01]">
                <div className="relative z-10 space-y-8">
                    <div className="w-20 h-20 bg-white/10 rounded-[28px] flex items-center justify-center mx-auto backdrop-blur-xl border border-white/20 shadow-inner group cursor-pointer hover:bg-white/20 transition-all">
                        <LifeBuoy className="w-10 h-10 text-white" />
                    </div>

                    <div className="space-y-3">
                        <h2 className="text-3xl font-black uppercase tracking-tighter mb-2">Still facing hurdles?</h2>
                        <p className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] max-w-sm mx-auto leading-loose">Our elite logistics controllers are active 24/7 to clear your path.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                        <button className="px-12 py-5 bg-white text-[#7c66dc] rounded-[22px] text-[10px] font-black uppercase tracking-widest shadow-xl hover:shadow-2xl hover:translate-y-[-2px] transition-all flex items-center gap-3 min-w-[200px] justify-center active:scale-95">
                            Open Ticket <ArrowRight size={14} />
                        </button>
                        <button className="px-12 py-5 bg-white/10 border border-white/20 backdrop-blur-md rounded-[22px] text-[10px] font-black uppercase tracking-widest hover:bg-white/20 transition-all flex items-center gap-3 min-w-[200px] justify-center active:scale-95">
                            <FileText size={14} /> Documentation
                        </button>
                    </div>
                </div>

                {/* Background Decor */}
                <div className="absolute top-[-20%] right-[-10%] w-96 h-96 bg-white/10 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute bottom-[-20%] left-[-10%] w-80 h-80 bg-black/10 rounded-full blur-[80px] pointer-events-none" />
            </div>
        </div>
    );
}
