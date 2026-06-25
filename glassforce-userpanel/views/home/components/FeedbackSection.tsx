import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Priya Sharma",
        location: "Mumbai",
        purchase: "Lumina Signature Ring",
        content: "I've worn this ring every single day for the past 6 months. Through washing dishes and taking showers, it hasn't tarnished or lost its shine at all. Absolutely incredible quality!",
        rating: 5,
    },
    {
        name: "Ananya Patel",
        location: "Bangalore",
        purchase: "Eternity Pearl Necklace",
        content: "The elegance of this necklace is unmatched. It looks and feels like solid gold, but at a fraction of the price. The packaging was also incredibly luxurious.",
        rating: 5,
    },
    {
        name: "Meera Reddy",
        location: "Hyderabad",
        purchase: "Classic Tennis Bracelet",
        content: "Finally, everyday jewelry that I don't have to take off! It survives my gym sessions and swimming pool visits without turning my skin green. So impressed.",
        rating: 5,
    },
];

export default function FeedbackSection() {
    return (
        <section className="py-20 md:py-32 bg-[#FDFBF7] overflow-hidden font-sans border-t border-[#F0F0F0]">
            <div className="max-w-[1400px] mx-auto px-6">
                {/* Header */}
                <div className="flex flex-col items-center mb-16 space-y-4">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] tracking-wide text-center">
                        What Our Customers Say
                    </h2>
                    <div className="w-16 h-[2px] bg-[#D4AF37]"></div>
                    <p className="text-[#666666] text-sm md:text-base font-light text-center max-w-2xl">
                        Trusted by thousands of women who refuse to compromise on their everyday elegance.
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white p-10 rounded-none border border-[#F0F0F0] flex flex-col h-full relative group hover:border-[#D4AF37]/50 hover:shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] transition-all duration-500"
                        >
                            {/* Quote Icon & Stars */}
                            <div className="flex justify-between items-center mb-8">
                                <Quote size={28} className="text-[#D4AF37] opacity-40 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="flex gap-1">
                                    {[...Array(item.rating)].map((_, i) => (
                                        <Star key={i} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                                    ))}
                                </div>
                            </div>

                            {/* Content */}
                            <p className="text-[#4A4A4A] text-[15px] leading-loose mb-10 italic font-serif">
                                "{item.content}"
                            </p>

                            {/* Footer */}
                            <div className="mt-auto pt-6 border-t border-[#F5F5F5] flex items-center justify-between">
                                <div>
                                    <h4 className="font-bold text-[#1A1A1A] text-base tracking-wide">{item.name}</h4>
                                    <p className="text-[11px] text-[#666666] font-medium uppercase tracking-widest mt-1.5">
                                        Purchased: {item.purchase}
                                    </p>
                                </div>
                                <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-widest">
                                    {item.location}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
