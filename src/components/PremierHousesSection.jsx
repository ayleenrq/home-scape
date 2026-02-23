const HOUSES = [
    {
        id: 1,
        name: 'Aurum Estate',
        price: '$3,850,000',
        address: '14 Ridgewood Terrace, Beverly Hills, CA',
        beds: 6, baths: 4,
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=85',
    },
    {
        id: 2,
        name: 'Cedarwood Manor',
        price: '$2,175,000',
        address: '88 Whispering Pines, Aspen, CO',
        beds: 4, baths: 3,
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=85',
    },
    {
        id: 3,
        name: 'Dusk Pavilion',
        price: '$4,920,000',
        address: '7 Sunset Blvd, Malibu, CA',
        beds: 5, baths: 4,
        image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&auto=format&fit=crop&q=85',
    },
    {
        id: 4,
        name: 'The Ivory Retreat',
        price: '$1,690,000',
        address: '320 Lakefront Drive, Austin, TX',
        beds: 4, baths: 2,
        image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&auto=format&fit=crop&q=85',
    },
    {
        id: 5,
        name: 'Maison Verdant',
        price: '$2,380,000',
        address: '55 Belleview Circle, Portland, OR',
        beds: 5, baths: 3,
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop&q=85',
    },
    {
        id: 6,
        name: 'Obsidian Heights',
        price: '$5,100,000',
        address: '1 Cliffside Way, Miami, FL',
        beds: 6, baths: 5,
        image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&auto=format&fit=crop&q=85',
    },
]

function HouseCard({ house }) {
    return (
        <div className="group cursor-pointer">
            <div className="relative h-64 rounded-xl overflow-hidden mb-4">
                {/* Badge — keep rounded-full */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#3f4036] z-10">
                    For Sale
                </div>
                <img
                    alt={house.name}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                    src={house.image}
                />
            </div>
            <div className="flex items-center gap-4 text-xs text-gray-500 mb-2">
                <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">bed</span> {house.beds} Bedrooms
                </span>
                <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">bathtub</span> {house.baths} Bathrooms
                </span>
            </div>
            <h3 className="text-lg font-[family-name:var(--font-display)] font-semibold mb-1">{house.name}</h3>
            <div className="flex items-baseline gap-2">
                <span className="font-bold text-[#3f4036]">{house.price}</span>
                <span className="text-xs text-gray-400 truncate">{house.address}</span>
            </div>
        </div>
    )
}

export default function PremierHousesSection() {
    return (
        <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto bg-white rounded-xl shadow-sm my-12">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl md:text-4xl font-[family-name:var(--font-display)] font-medium mb-4">
                        Our Most Sought-After Properties
                    </h2>
                    <p className="text-sm text-gray-500 max-w-md">
                        Each listing has been personally vetted for build quality, location prestige,
                        and long-term investment value.
                    </p>
                </div>
                <a
                    href="#"
                    className="hidden md:flex items-center gap-2 bg-black text-white px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wide hover:opacity-80 transition"
                >
                    View All
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {HOUSES.map((house) => (
                    <HouseCard key={house.id} house={house} />
                ))}
            </div>
        </section>
    )
}
