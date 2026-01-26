"use client";

const data = [
    {
        title: "Automated Expertise",
        description: "LogiPeace brings decades of Nigerian logistics experience into a single auto-resolving layer. From port congestion to interstate hurdles, our system knows the friction points and clears them autonomously."
    },
    {
        title: "The Resolution Engine",
        description: "Our core technology doesn't just track—it fixes. By predicting logistics failures before they occur, the Resolution Engine re-routes cargo and switches carriers to ensure your supply chain never stops."
    },
    {
        title: "Compliance Shield",
        description: "Eliminate the stress of Nigerian customs and regional regulations. Our platform auto-vets every shipment, resolving documentation issues instantly to keep your goods moving through every border."
    },
    {
        title: "Zero-Stress Guarantee",
        description: "We believe in a logistics experience where you never have to worry. Our transparent, auto-resolving process ensures that your cargo reaches its destination exactly as promised, with zero manual intervention required."
    }
];

export default function WhyChooseUs() {
    return (
        <section className="py-24 bg-[#FAF9F6] text-slate-900 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Heading */}
                <div className="text-center mb-24">
                    <h2 className="text-3xl md:text-5xl font-bold uppercase leading-tight tracking-tight max-w-5xl mx-auto">
                        WHERE RESOLUTION MEETS LOGISTICS <br />
                        – YOUR PEACE, OUR COMMITMENT.
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left Column: Text Info */}
                    <div className="space-y-12">
                        <h3 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
                            WHY CHOOSE US?
                        </h3>

                        <div className="space-y-10">
                            {data.map((item, index) => (
                                <div key={index} className="space-y-3">
                                    <h4 className="text-xl font-bold text-slate-900">
                                        {item.title}
                                    </h4>
                                    <p className="text-slate-500 text-sm leading-relaxed max-w-xl">
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Image */}
                    <div className="relative group">
                        <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                            <img
                                src="/assets/why-choose-us.png"
                                alt="LogiPeace Hub"
                                className="w-full h-auto object-cover transform transition-transform duration-[2000ms] group-hover:scale-105"
                            />
                        </div>
                        {/* Decorative background element */}
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-indigo-600/5 rounded-full blur-3xl -z-10"></div>
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-slate-200 rounded-full blur-3xl -z-10"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}
