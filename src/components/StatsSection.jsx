const STATS = [
    { value: '100%', label: 'Client Satisfaction Rate' },
    { value: '800+', label: 'Properties Sold' },
    { value: '40+', label: 'Cities Covered' },
    { value: '3,200+', label: 'Five-Star Reviews' },
]

export default function StatsSection() {
    return (
        <section className="py-12 border-y border-gray-200">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center md:text-left">
                    {STATS.map((stat, i) => (
                        <div
                            key={stat.label}
                            className={`${i < STATS.length - 1 ? 'md:border-r border-gray-200' : ''}`}
                        >
                            <h3 className="text-4xl font-[family-name:var(--font-display)] font-medium text-[#3f4036] mb-1">
                                {stat.value}
                            </h3>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
