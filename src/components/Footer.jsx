const SOCIAL_ICONS = ['facebook', 'alternate_email', 'camera_alt']

const NAV_COL1 = ['Home', 'About Us', 'Properties', 'Services']
const NAV_COL2 = ['Gallery', 'FAQs', 'Pricing', 'Contact']

export default function Footer() {
    return (
        <footer className="bg-white pt-20 pb-12 overflow-hidden relative border-t border-gray-200">
            {/* Background Watermark */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[15vw] font-bold text-gray-900/5 pointer-events-none select-none font-[family-name:var(--font-display)] leading-none -mb-4">
                HOMSCAPE
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-[family-name:var(--font-display)] font-bold">HomeScape</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Premium real estate, curated for those who believe where you live is just as important as how you live.
                        </p>
                    </div>

                    {/* Col 1 */}
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-5">Company</p>
                        <ul className="space-y-4 text-sm text-gray-600 font-medium">
                            {NAV_COL1.map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-[#3f4036] transition">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 2 */}
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-5">Resources</p>
                        <ul className="space-y-4 text-sm text-gray-600 font-medium">
                            {NAV_COL2.map((item) => (
                                <li key={item}>
                                    <a href="#" className="hover:text-[#3f4036] transition">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-5">Get in Touch</p>
                        <div className="text-sm text-gray-600 space-y-3">
                            <p className="leading-relaxed">88 Mayfair Row, Suite 12<br />London, W1K 4TJ — UK</p>
                            <p className="font-bold text-[#3f4036]">+44 (0) 20 7946 0890</p>
                            <p className="text-gray-500">hello@hommscape.com</p>
                            <div className="flex gap-3 mt-4">
                                {SOCIAL_ICONS.map((icon) => (
                                    <a
                                        key={icon}
                                        href="#"
                                        className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center hover:bg-[#3f4036] hover:text-white transition"
                                    >
                                        <i className="material-symbols-outlined text-sm">{icon}</i>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-200 text-xs text-gray-400">
                    <p>© 2025 HomeScape Ltd. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-[#3f4036] transition">Terms &amp; Conditions</a>
                        <a href="#" className="hover:text-[#3f4036] transition">Privacy Policy</a>
                        <a href="#" className="hover:text-[#3f4036] transition">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
