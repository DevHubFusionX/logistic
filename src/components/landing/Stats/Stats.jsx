"use client";

const stats = [
    { value: "99.8%", label: "Resolution Rate" },
    { value: "10K+", label: "Safe Deliveries" },
    { value: "24/7", label: "Active Guarding" },
    { value: "Instant", label: "Auto-Remediation" }
];

export default function Stats() {
    return (
        <section className="relative py-48 bg-white overflow-hidden">
            {/* Outlined Background Text */}
            <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none z-0">
                <span
                    className="text-[25vw] font-bold tracking-tighter leading-none whitespace-nowrap opacity-[0.02] uppercase"
                    style={{
                        WebkitTextStroke: '1px #0f172a',
                        color: 'transparent'
                    }}
                >
                    IMPACT
                </span>
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-32">
                    <span className="text-xs font-bold tracking-[0.4em] text-indigo-600 uppercase mb-6 block">
                        Our Impact
                    </span>
                    <h2 className="text-5xl md:text-7xl font-serif text-slate-950 leading-[0.9] tracking-tight">
                        Numbers That <br />
                        <span className="italic text-slate-400">Speak for Themselves.</span>
                    </h2>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group">
                            <div className="mb-6">
                                <span className="text-7xl lg:text-8xl font-serif text-slate-950 tracking-tight group-hover:text-indigo-600 transition-colors duration-500">
                                    {stat.value}
                                </span>
                            </div>
                            <div className="w-12 h-[1px] bg-slate-200 mx-auto mb-4 group-hover:w-20 group-hover:bg-indigo-600 transition-all duration-500" />
                            <span className="text-sm tracking-[0.2em] text-slate-400 uppercase font-medium">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
