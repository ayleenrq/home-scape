export default function AboutSection() {
    return (
        <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            {/* Heading Row */}
            <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
                <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] font-medium leading-tight max-w-2xl">
                    Your next chapter starts with the right address.
                </h2>
                {/* Video pill — keep rounded-full */}
                <div className="flex items-center gap-4 bg-white p-2 pr-6 rounded-full border border-gray-100 shadow-sm">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                        <img
                            alt="Video thumbnail"
                            className="w-full h-full object-cover"
                            src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=200&auto=format&fit=crop&q=80"
                        />
                        <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                            <span className="material-symbols-outlined text-white text-lg">play_arrow</span>
                        </div>
                    </div>
                    <p className="text-xs font-medium max-w-[200px] text-gray-500 leading-tight">
                        See how we help clients find their dream home in under 30 days
                    </p>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Big Image */}
                <div className="relative rounded-xl overflow-hidden h-[500px] group">
                    <img
                        alt="Stunning modern home exterior"
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=85"
                    />
                    {/* Stacked Avatar Circles */}
                    <div className="absolute bottom-6 right-6 flex">
                        {[
                            'https://lh3.googleusercontent.com/aida-public/AB6AXuB0m1Z79Jqqjltz0gTL1oepyttvatrus2GgmDU0fd49m5Tn2kiH2mi15MtQRd0REbDv4owFlOff8bQNfp1ukDOlznpIDCg2PRqjkeRv_9oqMACFrkq6BGvEZsHc4vLwLJj-f42rsJijbweAgt_GTdnf4Tz81qW_-37yx8WY0dDaELZPfL8_v9uZxmH0jTweV92AAHOY2sjpMtv5-YgNWYqcpBMxYBJBeaZsROEfXM8wx4gUllF9bkKL-kzt_XttZYKcNgh21ovTf6_U',
                            'https://lh3.googleusercontent.com/aida-public/AB6AXuCagq54URcxRS-NBsPPNQ2VGtmw79oQzg04l49E0smOFZs-TlpJjXliVx9q1uLXA6mXkBGg6UjMs_JneYJ1xkADon5AjkxWWD-iyXgRdwg3RDvpi52njEzzqfCITxsUPTSNsGb_V4wW5K4F77jdizzbLBZfM0o7U8IHl5t1gHdhM_Cbv60rFlf_srHQv1HQucDTK2uEMa0YbqixOTzekruwp20cgozV9XKUU8SJBBQ_-zBo2OpdLrX_jqPefliah4F8RKwfs2wf-9M2',
                        ].map((src, i) => (
                            <div
                                key={i}
                                className={`w-16 h-16 rounded-full border-2 border-white overflow-hidden ${i > 0 ? '-ml-4' : ''}`}
                            >
                                <img alt="Happy client" className="w-full h-full object-cover" src={src} />
                            </div>
                        ))}
                        <div className="w-16 h-16 rounded-full border-2 border-white overflow-hidden -ml-4 bg-white flex items-center justify-center text-xs font-bold text-[#3f4036]">
                            +4
                        </div>
                    </div>
                </div>

                {/* Info Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-full">
                    {/* Text Card */}
                    <div className="bg-white p-8 rounded-xl flex flex-col justify-between h-[240px] border border-gray-100">
                        <div>
                            <h3 className="text-xl font-[family-name:var(--font-display)] font-semibold mb-3">
                                Thoughtful spaces, extraordinary lives.
                            </h3>
                            <p className="text-sm text-gray-500 leading-relaxed">
                                We believe every square foot should serve a purpose — blending beauty, function, and intention seamlessly.
                            </p>
                        </div>
                        <button className="bg-white border border-gray-200 px-6 py-2 rounded-lg text-xs font-semibold w-max hover:bg-gray-50 transition">
                            Explore Design
                        </button>
                    </div>

                    {/* Image Card */}
                    <div className="bg-white p-4 rounded-xl border border-gray-100 h-[240px]">
                        <div className="h-32 rounded-lg overflow-hidden mb-4">
                            <img
                                alt="Elegant minimalist interior design"
                                className="w-full h-full object-cover"
                                src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=600&auto=format&fit=crop&q=80"
                            />
                        </div>
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-xs text-gray-500">Starting from</p>
                                <p className="text-lg font-bold text-[#3f4036]">$256K</p>
                            </div>
                            <button className="bg-[#3f4036] text-white p-2.5 rounded-lg hover:opacity-90 transition">
                                <span className="material-symbols-outlined text-sm block">arrow_forward</span>
                            </button>
                        </div>
                    </div>

                    {/* Nav Row */}
                    <div className="md:col-span-2 flex justify-between items-center mt-4">
                        <p className="text-sm text-gray-500 max-w-sm">
                            From intimate studios to sprawling estates — we source properties that fit your vision, not just your budget.
                        </p>
                        <div className="flex gap-2">
                            <button className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition">
                                <span className="material-symbols-outlined text-sm">arrow_back</span>
                            </button>
                            <button className="w-10 h-10 rounded-lg border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition">
                                <span className="material-symbols-outlined text-sm">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
