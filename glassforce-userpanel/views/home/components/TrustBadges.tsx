import { ShieldCheck, Droplet, Sparkles, Truck } from "lucide-react";

const badges = [
  {
    id: 1,
    icon: Sparkles,
    title: "18K Gold Plated",
    description: "Premium thick plating for a luxurious and long-lasting shine."
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Anti-Tarnish Guarantee",
    description: "Wear it every day. Our pieces resist fading and oxidation."
  },
  {
    id: 3,
    icon: Droplet,
    title: "Water Resistant",
    description: "Shower, sweat, and swim friendly jewellery."
  },
  {
    id: 4,
    icon: Truck,
    title: "Free Shipping",
    description: "Enjoy complimentary shipping on all orders over ₹999."
  }
];

export default function TrustBadges() {
  return (
    <section className="w-full bg-[#1A1A1A] py-16 font-sans">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {badges.map((badge) => (
            <div key={badge.id} className="flex flex-col items-center text-center pt-8 sm:pt-0 sm:px-6 lg:px-8 first:pt-0 first:border-t-0">
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-[#D4AF37]">
                <badge.icon size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-white font-serif text-xl tracking-wide mb-3">
                {badge.title}
              </h3>
              <p className="text-[#A0A0A0] text-sm font-light leading-relaxed">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
