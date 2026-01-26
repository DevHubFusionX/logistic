"use client";

const partners = [
    "Pfizer", "Nestlé", "Unilever", "DHL", "Maersk", "BASF"
];

export default function Partners() {
    return (
        <section className="py-24 bg-white border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-xs font-bold tracking-[0.4em] text-indigo-400 uppercase">
                        Trusted By Industry Leaders
                    </span>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 items-center">
                    {partners.map((partner, index) => (
                        <div
                            key={index}
                            className="text-center group"
                        >
                            <span className="text-2xl lg:text-3xl font-serif text-slate-200 group-hover:text-slate-400 transition-colors duration-500">
                                {partner}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
