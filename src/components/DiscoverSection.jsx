const PROPERTIES = [
    {
        id: 1,
        name: 'Villa Serenova',
        location: 'Bali, Indonesia',
        beds: 5, baths: 3, area: 520,
        image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&auto=format&fit=crop&q=85',
    },
    {
        id: 2,
        name: 'Skyline Penthouse',
        location: 'Jakarta Selatan',
        beds: 3, baths: 2, area: 280,
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&auto=format&fit=crop&q=85',
    },
    {
        id: 3,
        name: 'The Treetop House',
        location: 'Ubud, Bali',
        beds: 4, baths: 2.5, area: 390,
        image: 'https://images.unsplash.com/photo-1601918774946-25832a4be0d6?w=900&auto=format&fit=crop&q=85',
    },
]

function PropertyCard({ property }) {
    return (
        <div className="group">
            <div className="relative overflow-hidden rounded-xl h-[400px] mb-4">
                <img
                    alt={property.name}
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
                    src={property.image}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <button className="bg-white/20 backdrop-blur-md border border-white/40 text-white w-24 h-24 rounded-full text-xs font-semibold hover:bg-white/30 transition flex flex-col items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-base">open_in_new</span>
                        <span>View</span>
                    </button>
                </div>
            </div>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-lg font-[family-name:var(--font-display)] font-bold">{property.name}</h3>
                    <div className="flex items-center text-xs text-gray-500 mt-1 gap-4">
                        <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">bed</span> {property.beds}
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">bathtub</span> {property.baths}
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">square_foot</span> {property.area} m²
                        </span>
                    </div>
                </div>
                <div className="text-right">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        <span>{property.location}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function DiscoverSection() {
    return (
        <section className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                    <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] font-medium leading-tight">
                        Handpicked Gems Across HomeScape
                    </h2>
                    <p className="text-gray-500 mt-4 max-w-lg">
                        From serene hillside retreats to vibrant urban residences — every property in our
                        portfolio is chosen for its character, quality, and lifestyle potential.
                    </p>
                </div>
                <div className="mt-6 md:mt-0">
                    <a href="#" className="text-sm font-semibold border-b border-gray-800 pb-1 hover:opacity-70 transition">
                        Browse All Listings
                    </a>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PROPERTIES.map((p) => (
                    <PropertyCard key={p.id} property={p} />
                ))}
            </div>
        </section>
    )
}
