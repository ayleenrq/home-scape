const NAV_LINKS = ['Home', 'About Us', 'Property List', 'Contact Us']

export default function Navbar() {
    return (
        <nav className="absolute top-0 left-0 w-full z-50 py-6 px-6 md:px-12 lg:px-24 flex justify-between items-center text-white">
            {/* Logo */}
            <div className="text-2xl font-[family-name:var(--font-display)] font-bold tracking-wide">
                HomeScape
            </div>

            {/* Nav links — keep rounded-full (navbar exception) */}
            <div className="hidden md:flex items-center space-x-2 bg-white/20 backdrop-blur-md px-2 py-1.5 rounded-full border border-white/20">
                {NAV_LINKS.map((link, i) => (
                    <a
                        key={link}
                        href="#"
                        className={`px-5 py-2 rounded-full text-sm font-medium transition ${i === 0
                                ? 'bg-white text-[#3f4036] hover:bg-opacity-90'
                                : 'hover:bg-white/10 text-white'
                            }`}
                    >
                        {link}
                    </a>
                ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 hover:opacity-80 transition">
                    <span className="material-symbols-outlined text-sm">language</span>
                    <span className="text-sm font-medium">Eng</span>
                </button>
                <a
                    href="#"
                    className="bg-[#8EA66D] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:opacity-90 transition"
                >
                    Sign Up
                </a>
            </div>
        </nav>
    )
}
