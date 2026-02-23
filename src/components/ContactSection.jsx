export default function ContactSection() {
    return (
        <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row rounded-xl overflow-hidden bg-[#3f4036] shadow-2xl">
                {/* Image */}
                <div className="w-full lg:w-1/2 h-[400px] lg:h-auto">
                    <img
                        alt="Warm and inviting luxury interior"
                        className="w-full h-full object-cover"
                        src="https://images.unsplash.com/photo-1616137466211-f939a420be84?w=1000&auto=format&fit=crop&q=85"
                    />
                </div>

                {/* Form */}
                <div className="w-full lg:w-1/2 p-8 md:p-16 text-white">
                    <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] font-medium mb-3">
                        Let's find what you're looking for.
                    </h2>
                    <p className="text-sm text-white/60 mb-8 leading-relaxed">
                        Tell us a little about yourself and we'll match you with the right properties —
                        no spam, no pressure, just results.
                    </p>
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs text-gray-300 uppercase tracking-wider font-semibold">First Name</label>
                                <input
                                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-[#8EA66D] placeholder-white/30 text-white outline-none transition"
                                    placeholder="e.g. Sarah"
                                    type="text"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs text-gray-300 uppercase tracking-wider font-semibold">Last Name</label>
                                <input
                                    className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-[#8EA66D] placeholder-white/30 text-white outline-none transition"
                                    placeholder="e.g. Johnson"
                                    type="text"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs text-gray-300 uppercase tracking-wider font-semibold">I'm looking to</label>
                            <select className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-[#8EA66D] text-white/80 [&>option]:text-gray-800 outline-none transition">
                                <option>Purchase a Property</option>
                                <option>Sell My Property</option>
                                <option>Rent or Lease</option>
                                <option>Get Investment Advice</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs text-gray-300 uppercase tracking-wider font-semibold">Tell us more</label>
                            <textarea
                                className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-[#8EA66D] placeholder-white/35 text-white outline-none transition"
                                placeholder="Share your ideal location, budget range, or any specific requirements…"
                                rows={3}
                            />
                        </div>
                        <button
                            type="submit"
                            className="bg-white text-[#3f4036] px-8 py-3 rounded-lg text-sm font-bold w-full md:w-auto hover:bg-gray-100 transition"
                        >
                            Send My Enquiry
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}
