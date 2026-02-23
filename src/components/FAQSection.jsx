import { useState } from 'react'

const FAQS = [
    {
        id: 1,
        question: 'What types of properties does HomeScape offer?',
        answer:
            'We curate a diverse portfolio spanning luxury villas, modern city apartments, lakeside retreats, and commercial spaces. Every listing is personally vetted for quality, location, and long-term value — so you can invest with confidence.',
        image: 'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=400&auto=format&fit=crop&q=80',
    },
    { id: 2, question: 'How do I know if a property is a smart investment?', answer: 'Our advisors conduct in-depth market analysis, neighbourhood growth projections, and rental yield assessments for every property, giving you a clear picture of ROI before you commit.' },
    { id: 3, question: 'Do I need an agent to buy through HomeScape?', answer: 'Not necessarily — but our dedicated property consultants are available at no extra cost to guide you from shortlist to signed contract, making the process stress-free.' },
    { id: 4, question: 'What does the buying process look like?', answer: "It's simple: browse listings, schedule a viewing, receive a tailored offer, complete legal checks, then sign and move in. Our team manages every step seamlessly." },
    { id: 5, question: 'Can I schedule a private tour before committing?', answer: 'Absolutely. We offer both in-person and virtual 3D tours. Simply request a viewing on any listing page and we\'ll confirm within 24 hours.' },
]

function FAQItem({ faq, isOpen, onToggle }) {
    return (
        <div
            className={`border rounded-xl border-gray-200 p-6 transition cursor-pointer ${isOpen ? 'bg-white shadow-sm' : 'bg-transparent hover:bg-white'
                }`}
            onClick={onToggle}
        >
            <div className="flex justify-between items-center">
                <h3 className="text-base font-medium pr-4">{faq.question}</h3>
                <span className="material-symbols-outlined text-gray-400 flex-shrink-0">
                    {isOpen ? 'expand_less' : 'expand_more'}
                </span>
            </div>

            {isOpen && faq.answer && (
                <div className="flex flex-col md:flex-row gap-6 mt-4">
                    <p className="text-sm text-gray-500 leading-relaxed flex-1">{faq.answer}</p>
                    {faq.image && (
                        <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden flex-shrink-0">
                            <img alt="Property interior" className="w-full h-full object-cover" src={faq.image} />
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default function FAQSection() {
    const [openId, setOpenId] = useState(1)

    return (
        <section className="py-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-12">
                <div className="w-full md:w-1/3">
                    <h2 className="text-4xl font-[family-name:var(--font-display)] font-medium mb-6">
                        Got questions? We have answers.
                    </h2>
                    <p className="text-sm text-gray-500 leading-relaxed">
                        Whether you're a first-time buyer or a seasoned investor, our team
                        is here to demystify real estate and put you in control of every decision.
                    </p>
                </div>

                <div className="w-full md:w-2/3 space-y-4">
                    {FAQS.map((faq) => (
                        <FAQItem
                            key={faq.id}
                            faq={faq}
                            isOpen={openId === faq.id}
                            onToggle={() => setOpenId(openId === faq.id ? null : faq.id)}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}
