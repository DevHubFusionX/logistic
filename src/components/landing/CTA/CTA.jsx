"use client";

import Link from "next/link";

export default function CTA() {
    return (
        <section className="bg-[#1E3A8A] py-40 flex flex-col items-center justify-center text-center px-6">
            <div className="max-w-3xl mx-auto flex flex-col items-center gap-12">

                {/* Icon */}
                <div className="w-12 h-12 rounded-full border-2 border-white/10 flex items-center justify-center">
                    <div className="w-4 h-4 bg-[#0D9488] rounded-sm" />
                </div>

                {/* Text Content */}
                <div className="space-y-6">
                    <h2 className="text-2xl md:text-5xl font-medium text-white leading-tight">
                        From shipment to settlement to satisfaction, <br className="hidden md:block" />
                        we solve the thing behind the thing.
                    </h2>

                    <p className="text-lg md:text-xl text-indigo-200 font-medium">
                        Call it logistics-to-software. Or just call it peace.
                    </p>
                </div>

                {/* Button */}
                <Link
                    href="/book-call"
                    className="flex items-center gap-2 px-6 py-2 bg-[#0D9488] text-white font-bold uppercase text-[10px] tracking-widest rounded-full hover:bg-[#0F766E] transition-colors"
                >
                    <div className="w-1.5 h-1.5 rounded-full border border-white animate-spin" style={{ animationDuration: '3s' }} />
                    Book a Demo
                </Link>

            </div>
        </section>
    );
}
