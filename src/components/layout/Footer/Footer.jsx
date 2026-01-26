"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#1E3A8A] pt-24 pb-12 overflow-hidden text-white">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

                {/* Top Section: Newsletter & Links */}
                <div className="grid lg:grid-cols-2 gap-20 mb-32">

                    {/* Left: Newsletter */}
                    <div className="max-w-md">
                        <div className="w-8 h-8 bg-[#0D9488] rounded-md mb-8" />
                        <h3 className="text-3xl font-serif mb-4 text-white">Join our newsletter</h3>
                        <p className="text-slate-100/70 mb-8 leading-relaxed">
                            Sign up to our mailing list below and be the first to know about new updates. Don't worry, we hate spam too.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="email"
                                placeholder="anakin@jedi.com"
                                className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 flex-1 outline-none focus:border-[#0D9488] transition-colors"
                            />
                            <button className="bg-white hover:bg-slate-100 text-[#1E3A8A] px-6 py-3 rounded-lg font-medium transition-colors whitespace-nowrap">
                                Join Newsletter
                            </button>
                        </div>
                    </div>

                    {/* Right: Links */}
                    <div className="flex gap-20 lg:justify-end">
                        <div className="space-y-6">
                            <h4 className="text-xl font-serif text-white">Pages</h4>
                            <ul className="space-y-4 text-slate-400">
                                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                                <li><Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
                                <li><Link href="/book-call" className="hover:text-white transition-colors">Book a call</Link></li>
                                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                                <li><Link href="/blog" className="hover:text-white transition-colors">Blog (soon)</Link></li>
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <h4 className="text-xl font-serif text-white">Information</h4>
                            <ul className="space-y-4 text-slate-400">
                                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link></li>
                                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                                <li><Link href="/404" className="hover:text-white transition-colors">404</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Big Text */}
                <div className="mb-12 select-none pointer-events-none">
                    <h1 className="text-[14vw] leading-[0.8] font-black tracking-tighter text-center lg:text-left text-[#E2E8F0]">
                        LOGIPEACE
                    </h1>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 border-t border-slate-800 pt-8">
                    <p>© {new Date().getFullYear()} LogiPeace. Created with love.</p>
                </div>
            </div>
        </footer>
    );
}
