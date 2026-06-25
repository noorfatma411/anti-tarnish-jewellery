"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
    {
        question: "Will this jewellery turn my skin green?",
        answer: "No, never. Our jewellery is crafted with premium 18k gold thickly plated over surgical-grade stainless steel. It is 100% hypoallergenic and completely free of cheap metals like copper or nickel that cause discoloration.",
    },
    {
        question: "Can I wear this in the shower or swimming pool?",
        answer: "Yes! All Lumina pieces are rigorously tested to be water-resistant and anti-tarnish. You can wear them while showering, swimming, or working out—they will never lose their signature shine.",
    },
    {
        question: "What does your Lifetime Shine Guarantee cover?",
        answer: "We are incredibly confident in our quality. If your jewellery ever tarnishes, fades, or loses its color under normal everyday wear, we will replace it completely free of charge.",
    },
    {
        question: "How long does shipping take?",
        answer: "We process all orders within 24 hours. Standard shipping takes 3-5 business days across India, while our premium express shipping delivers in 1-2 business days.",
    },
    {
        question: "Do you offer returns or exchanges?",
        answer: "Yes, we offer a hassle-free 14-day return policy. If you aren't completely in love with your pieces, simply return them in their original packaging for a full refund.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-20 md:py-32 bg-white font-sans border-t border-[#F0F0F0]">
            <div className="max-w-[800px] mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col items-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] tracking-wide text-center">
                        Jewellery Care & FAQ
                    </h2>
                    <div className="w-16 h-[2px] bg-[#D4AF37]"></div>
                    <p className="text-[#666666] text-sm md:text-base font-light text-center">
                        Everything you need to know about our anti-tarnish promise.
                    </p>
                </div>

                {/* FAQ List */}
                <div className="space-y-4">
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-none border border-[#F0F0F0] overflow-hidden transition-all duration-300 hover:border-[#D4AF37]/40"
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-[#FDFBF7] transition-colors"
                            >
                                <span className={`text-[16px] font-serif tracking-wide transition-colors ${openIndex === index ? 'text-[#D4AF37]' : 'text-[#1A1A1A]'}`}>
                                    {item.question}
                                </span>
                                <ChevronDown
                                    size={18}
                                    className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-[#D4AF37]' : 'text-[#666666]'}`}
                                />
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="px-8 pb-8 text-[15px] text-[#666666] leading-loose pt-2">
                                    {item.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
