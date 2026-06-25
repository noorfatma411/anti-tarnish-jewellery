"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqData = [
    {
        question: "What is home replacement service?",
        answer: "Our home replacement service brings our expert technicians to your doorstep. We replace your car glass at your location, saving you a trip to the service provider. This service is designed for your ultimate convenience.",
    },
    {
        question: "What are the payment options?",
        answer: "We accept all major credit/debit cards, UPI, and net banking. You can also pay via cash or digital modes at the time of service for certain bookings. All transactions are secured with bank-grade encryption.",
    },
    {
        question: "What are your service timings?",
        answer: "Our services are available from 10:00 AM to 8:00 PM, 7 days a week. You can book an appointment at your preferred time slot through our platform.",
    },
    {
        question: "Do you service and replace all car glass?",
        answer: "Yes, we provide glass replacement services for all types of car glass including windshields, side door glass, and rear windows for all major car brands and models.",
    },
    {
        question: "How do I know which service provider is assigned?",
        answer: "Once your booking is confirmed, you will receive an email with the details of the nearest authorized service provider and the expert technician assigned to your service.",
    },
    {
        question: "What warranty do you provide?",
        answer: "We provide a 6 months warranty on our workmanship and the standard manufacturer warranty on all premium glass products used. Your satisfaction and safety are our top priorities.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleAccordion = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="py-12 md:py-24 bg-neutral-bg font-sans">
            <div className="max-w-[800px] mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-[28px] md:text-[40px] font-bold text-neutral-text-primary mb-3 md:mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-neutral-text-secondary text-sm md:text-base">
                        Find answers to common questions about our services
                    </p>
                </div>

                {/* FAQ List */}
                <div className="space-y-4">
                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-[#F0F0F0] overflow-hidden transition-all duration-300"
                        >
                            <button
                                onClick={() => toggleAccordion(index)}
                                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-neutral-bg/50 transition-colors"
                            >
                                <span className={`text-[15px] font-medium transition-colors ${openIndex === index ? 'text-primary' : 'text-neutral-text-primary'}`}>
                                    {item.question}
                                </span>
                                <ChevronDown
                                    size={18}
                                    className={`text-neutral-text-secondary transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-primary' : ''}`}
                                />
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'}`}
                            >
                                <div className="px-8 pb-6 text-[14px] text-neutral-text-secondary leading-relaxed border-t border-[#F0F0F0]/50 pt-4">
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
