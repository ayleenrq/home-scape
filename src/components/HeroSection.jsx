const FILTER_TAGS = ['City', 'House', 'Residential', 'Apartment']

export default function HeroSection() {
    return (
        <section className="relative h-screen w-full flex flex-col overflow-hidden">
            {/* ── Background Image ───────────────────────────── */}
            <div className="absolute inset-0 z-0">
                <img
                    alt="Luxury modern villa surrounded by lush greenery"
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=2000&auto=format&fit=crop&q=90"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/65" />
            </div>

            {/* ── Inner wrapper — full height column ─────────── */}
            <div className="relative z-10 flex flex-col h-full px-6 md:px-12 lg:px-24 max-w-7xl mx-auto w-full">

                {/* Hero text — vertically centered */}
                <div className="flex-1 flex flex-col justify-center pt-24">
                    <div className="flex flex-wrap gap-2 mb-6">
                        <span className="bg-white text-[#3f4036] px-4 py-1.5 rounded-full text-sm font-medium">
                            House
                        </span>
                        <span className="bg-white/25 backdrop-blur-sm border border-white/30 text-white px-4 py-1.5 rounded-full text-sm">
                            Apartment
                        </span>
                        <span className="bg-white/25 backdrop-blur-sm border border-white/30 text-white px-4 py-1.5 rounded-full text-sm">
                            Residential
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-[family-name:var(--font-display)] font-medium leading-[1.1] text-white mb-5 max-w-3xl">
                        Where Every Home<br />Tells Your Story.
                    </h1>

                    <p className="text-white/75 text-sm md:text-base max-w-md leading-relaxed font-light">
                        Discover handpicked properties that blend luxury, nature, and modern
                        living — curated for those who refuse to compromise.
                    </p>
                </div>

                {/* ── Search Card — pinned to bottom ─────────────── */}
                <div className="pb-10">
                    <div className="bg-white p-5 rounded-xl shadow-2xl border border-[#e5e5e5]">
                        <h3 className="text-base font-[family-name:var(--font-display)] font-semibold mb-4 text-gray-800">
                            Find your perfect property
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                                    Property type
                                </label>
                                <input
                                    className="w-full bg-gray-100 border-none rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3f4036] transition"
                                    placeholder="e.g. Villa, Condo"
                                    type="text"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                                    Budget
                                </label>
                                <div className="relative">
                                    <select className="w-full bg-gray-100 border-none rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3f4036] appearance-none cursor-pointer">
                                        <option>Any Budget</option>
                                        <option>$100k – $500k</option>
                                        <option>$500k – $1M</option>
                                        <option>$1M – $5M</option>
                                        <option>$5M+</option>
                                    </select>
                                    <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-gray-400 pointer-events-none text-[18px]">
                                        unfold_more
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                                    Location
                                </label>
                                <div className="relative">
                                    <select className="w-full bg-gray-100 border-none rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3f4036] appearance-none cursor-pointer">
                                        <option>Any Location</option>
                                        <option>New York</option>
                                        <option>Los Angeles</option>
                                        <option>Miami</option>
                                        <option>Chicago</option>
                                        <option>Austin</option>
                                    </select>
                                    <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-gray-400 pointer-events-none text-[18px]">
                                        unfold_more
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                                    Bedrooms
                                </label>
                                <div className="relative">
                                    <select className="w-full bg-gray-100 border-none rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#3f4036] appearance-none cursor-pointer">
                                        <option>Any size</option>
                                        <option>1 – 2 Bedrooms</option>
                                        <option>3 – 4 Bedrooms</option>
                                        <option>5+ Bedrooms</option>
                                    </select>
                                    <span className="material-symbols-outlined absolute right-2.5 top-2.5 text-gray-400 pointer-events-none text-[18px]">
                                        unfold_more
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row justify-between items-center border-t border-gray-100 pt-4 gap-3">
                            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full sm:w-auto">
                                <span className="text-sm font-semibold text-gray-900 whitespace-nowrap">Filter:</span>
                                {FILTER_TAGS.map((tag) => (
                                    <button
                                        key={tag}
                                        className="px-3 py-1.5 rounded-full bg-gray-100 text-xs font-medium hover:bg-gray-200 transition whitespace-nowrap"
                                    >
                                        {tag}
                                    </button>
                                ))}
                            </div>
                            <button className="w-full sm:w-auto bg-[#3f4036] text-white px-7 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition shadow-lg whitespace-nowrap">
                                Search Properties
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
