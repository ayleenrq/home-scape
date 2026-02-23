import { useState } from 'react'

const TESTIMONIALS = [
    {
        id: 1,
        quote:
            "HommeScape didn't just help us find a house — they found our home. The level of care and expertise throughout the process was unlike anything we'd experienced before.",
        name: 'Alexandra & James Whitmore',
        role: 'Homeowners, Beverly Hills',
    },
    {
        id: 2,
        quote:
            "As a first-time investor, I was nervous. The HommeScape team walked me through every detail, and within six weeks I'd secured a property that exceeded my yield targets.",
        name: 'Marcus Tan',
        role: 'Property Investor, Singapore',
    },
    {
        id: 3,
        quote:
            "The virtual tours, the neighbourhood breakdowns, the transparent pricing — HommeScape made relocating internationally feel completely manageable and even exciting.",
        name: 'Priya Shenoy',
        role: 'Creative Director, relocating from London',
    },
]

const AVATARS = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDTA0zZ9ydBonuHgyRz50O-cXmBVBo8CHeyLOTYE7QA5991yIQ4Sr2SebnDpWCIgQteyNw2udf7BRKTzLp6sf-3bhoMf8h1MeA7Qp-SZZ87txDlq1elXxZOQuWDBrQFPao25j7rizqyP_-2JlcvnERBYJjtpM4tGbQU2o8-RbKDetf14XzAVyaxMWIT8Rp_9BnjKvkefSUIAD4G8EvwEkTrKsC0YzrkLeluTSagzEUO6WwQKl5RDg2Iq7a0mC_jl7_4aJ22xIrvOtk1',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCjr2YxbYhylzjfy5KRw-nyk_tAlP9KZTxaZhPVMAunPPWtDyD5jfMPRnymLBodOH-TnNdReYPX_EIlPyxvLrLAxrPMm-gZIpSkoMMUbly7e2R90cKJx8rQ7iCBxC0wFSsIXVADW0crDM1R0ypiPIUBswydxrdsVvTG8J3ALcJ9ric52Led9Hfb0AhGLlYW-Lepb5kGGwuW36f8Q6OV6O2jTGH9Jp8jloOlbd9Fjj5BQyVJd68MUQA9lqHG1T9qX0MGQ_4rsuuA0R2P',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCGCwiM6JA4Qo7VTIPehqkPNZzpw72rN3exElxeipEvtUhmubSyWrQyWWw971ShdrKYCfAX59vowfavdigksFtcfp83xSoErD2ITe5DOHrT1OvIwxVnjRv8_RlqLdmXXQBiodEGtoSYsyJIxDsrwXcm9AdTorsJv2Q7-JZOEBNeaRB2Y2vdo9rzRxsKw6jtgbDRjBrn2Yr0wAq1Mq48wgpJVCnDeynsnMVftr19iYa5ocFmbj8H0fwtr11zqkZYx-VtglXgR54lDd4f',
]

export default function TestimonialsSection() {
    const [index, setIndex] = useState(0)
    const current = TESTIMONIALS[index]

    const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
    const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length)

    return (
        <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
                {/* Image Side */}
                <div className="w-full lg:w-1/2 relative">
                    <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
                        <img
                            alt="Happy homeowner in their new living room"
                            className="w-full h-full object-cover"
                            src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1000&auto=format&fit=crop&q=85"
                        />
                    </div>
                    {/* Review badge */}
                    <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-xl shadow-lg border border-gray-100 max-w-xs hidden md:block">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="flex -space-x-2">
                                {AVATARS.map((src, i) => (
                                    <img
                                        key={i}
                                        alt="Happy client avatar"
                                        className="w-8 h-8 rounded-full border-2 border-white"
                                        src={src}
                                    />
                                ))}
                            </div>
                        </div>
                        <p className="text-xs font-semibold leading-snug">
                            Trusted by <span className="font-bold">3,200+</span> happy homeowners worldwide
                        </p>
                    </div>
                </div>

                {/* Text Side */}
                <div className="w-full lg:w-1/2 space-y-8">
                    <h2 className="text-4xl md:text-5xl font-[family-name:var(--font-display)] font-medium leading-tight">
                        Real homes. Real stories. Real results.
                    </h2>
                    <div className="space-y-4">
                        <span className="text-6xl text-gray-200 font-serif leading-none block">"</span>
                        <p className="text-xl md:text-2xl font-light leading-relaxed text-gray-600 -mt-6">
                            {current.quote}
                        </p>
                        <div>
                            <h4 className="text-base font-bold">{current.name}</h4>
                            <p className="text-sm text-gray-500">{current.role}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 pt-2">
                        <button
                            onClick={prev}
                            className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-[#3f4036] hover:text-white hover:border-[#3f4036] transition"
                        >
                            <span className="material-symbols-outlined text-sm">arrow_back</span>
                        </button>
                        <button
                            onClick={next}
                            className="w-12 h-12 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-[#3f4036] hover:text-white hover:border-[#3f4036] transition"
                        >
                            <span className="material-symbols-outlined text-sm">arrow_forward</span>
                        </button>
                        <span className="text-sm text-gray-400 ml-2">
                            {index + 1} / {TESTIMONIALS.length}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    )
}
