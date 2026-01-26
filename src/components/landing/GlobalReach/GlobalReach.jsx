import Link from "next/link";

export default function GlobalReach() {
    return (
        <section className="py-24 bg-[#FDFDFD]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-slate-900 uppercase leading-tight tracking-tight max-w-4xl mx-auto">
                        Across Nigeria, Beyond Delay <br />
                        – Your Auto-Resolving Partner.
                    </h2>
                </div>

                <div className="relative w-full max-w-4xl mx-auto mb-20">
                    <img
                        src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                        alt="LogiPeace Global Network"
                        className="w-full h-auto object-cover rounded-2xl shadow-2xl animate-float"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                    <div className="relative rounded-2xl overflow-hidden group cursor-pointer shadow-xl">
                        <img
                            src="https://images.unsplash.com/photo-1621955964441-c173e01c135b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Logistics Operations"
                            className="w-full h-[300px] md:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center pl-1 group-hover:scale-110 transition-transform duration-300 border border-white/30">
                                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-1"></div>
                            </div>
                        </div>
                        <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black/80 to-transparent w-full">
                            <p className="text-white text-sm font-medium leading-relaxed max-w-xs">
                                Take a glimpse into our world of creativity and innovation.
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-slate-600 text-lg leading-relaxed mb-10 text-justify">
                            We understand that the Nigerian logistics landscape is complex. Whether you're moving goods across states or importing from overseas, LogiPeace is here to ensure that every friction point is resolved before it disrupts your business. Our extensive network and predictive technology act as a shield, ensuring your shipments reach their destination with total peace of mind, no matter the obstacles.
                        </p>

                        <Link
                            href="/signup"
                            className="inline-flex items-center gap-3 px-8 py-4 bg-[#1E3A8A] text-white text-xs font-bold tracking-widest uppercase rounded hover:bg-[#172554] transition-all hover:gap-4"
                        >
                            <span className="text-[#0D9488] font-bold text-lg">»</span>
                            Join the Resolution
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

