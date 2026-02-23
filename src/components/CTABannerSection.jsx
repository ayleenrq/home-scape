export default function CTABannerSection() {
    return (
        <section className="relative h-[600px] flex items-end justify-center overflow-hidden w-full my-12">
            <div className="absolute inset-0 z-0">
                <img
                    alt="Breathtaking luxury property at golden hour"
                    className="w-full h-full object-cover"
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=2000&auto=format&fit=crop&q=85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
            </div>

            <div className="relative z-10 w-full px-6 md:px-12 lg:px-24 pb-20">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8 border-b border-white/20 pb-12">
                    <h2 className="text-5xl md:text-7xl lg:text-8xl font-[family-name:var(--font-display)] font-medium text-white leading-[0.9] tracking-tight uppercase max-w-4xl">
                        Live Better,<br />
                        Live With <span className="text-[#8EA66D]/90 italic">HomeScape</span>
                    </h2>
                    <button className="bg-white text-black px-10 py-4 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-gray-100 transition mb-2 whitespace-nowrap">
                        Start Your Search
                        <span className="material-symbols-outlined text-sm">arrow_outward</span>
                    </button>
                </div>
                <div className="flex justify-between text-white/50 text-xs uppercase tracking-widest mt-6 font-medium">
                    <span>©2025 HomeScape Residence</span>
                    <span>All Rights Reserved</span>
                </div>
            </div>
        </section>
    )
}
