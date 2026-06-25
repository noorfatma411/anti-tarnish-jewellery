import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Rajesh Kumar",
        location: "Bhubaneswar",
        vehicle: "Maruti Fronx",
        content: "Excellent service! They replaced my windshield at home within 3 hours. The quality is as good as the original.",
        rating: 5,
    },
    {
        name: "Priya Sharma",
        location: "Kolkata",
        vehicle: "Skoda Kushaq",
        content: "Very professional team. The booking process was smooth and transparent. Highly recommend Glass Force.",
        rating: 5,
    },
    {
        name: "Vikram Singh",
        location: "Bhubaneswar",
        vehicle: "Audi A4",
        content: "Best premium glass service I've found. The service provider was clean and the technician was highly skilled.",
        rating: 5,
    },
];

export default function FeedbackSection() {
    return (
        <section className="py-12 md:py-24 bg-[#F3F5F780] overflow-hidden font-sans">
            <div className="max-w-[1400px] mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-[28px] md:text-[40px] font-bold text-neutral-text-primary mb-3 md:mb-4">
                        What Our Customers Say
                    </h2>
                    <p className="text-neutral-text-secondary text-base md:text-lg">
                        Trusted by premium car owners across India
                    </p>
                </div>

                {/* Testimonial Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-[0_4px_25px_rgba(0,0,0,0.03)] flex flex-col h-full relative group hover:shadow-md transition-all duration-300"
                        >
                            {/* Quote Icon */}
                            <div className="mb-6">
                                <div className="w-10 h-10 rounded-lg bg-neutral-light-blue flex items-center justify-center">
                                    <Quote size={20} className="text-primary fill-primary/10" />
                                </div>
                            </div>

                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} size={18} className="fill-[#FFB800] text-[#FFB800]" />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-[#4A5871] text-[15px] leading-relaxed mb-10 italic">
                                "{item.content}"
                            </p>

                            {/* Footer */}
                            <div className="mt-auto pt-6 border-t border-[#F0F0F0] flex items-end justify-between">
                                <div>
                                    <h4 className="font-bold text-[#122434] text-base">{item.name}</h4>
                                    <p className="text-[12px] text-neutral-text-secondary font-medium">{item.vehicle}</p>
                                </div>
                                <span className="text-[11px] font-bold text-neutral-text-secondary capitalize">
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
