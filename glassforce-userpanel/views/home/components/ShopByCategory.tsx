import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Signature Rings",
    image: "/images/category-rings.png",
    link: "/shop?category=rings"
  },
  {
    id: 2,
    name: "Elegant Necklaces",
    image: "/images/category-necklaces.png",
    link: "/shop?category=necklaces"
  },
  {
    id: 3,
    name: "Classic Bracelets",
    image: "/images/category-bracelets.png",
    link: "/shop?category=bracelets"
  },
  {
    id: 4,
    name: "Statement Earrings",
    image: "/images/category-earrings.png",
    link: "/shop?category=earrings"
  }
];

export default function ShopByCategory() {
  return (
    <section className="w-full bg-[#FDFBF7] py-20 font-sans">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col items-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] tracking-wide text-center">
            Shop by Category
          </h2>
          <div className="w-16 h-[2px] bg-[#D4AF37]"></div>
          <p className="text-[#666666] text-sm md:text-base font-light text-center max-w-2xl">
            Explore our meticulously curated collections. Every piece is crafted with precision, designed to be anti-tarnish and water-resistant for your everyday elegance.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={category.link}
              className="group flex flex-col items-center gap-6"
            >
              <div className="relative w-full aspect-square max-w-[280px] overflow-hidden rounded-full block border-[6px] border-transparent group-hover:border-[#D4AF37]/20 transition-all duration-500">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Subtle overlay for luxury feel */}
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>

              <div className="flex flex-col items-center gap-2">
                <h3 className="text-lg md:text-xl font-serif text-[#1A1A1A] tracking-wide text-center group-hover:text-[#D4AF37] transition-colors duration-300">
                  {category.name}
                </h3>
                <div className="flex items-center gap-1 text-[#D4AF37] opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-xs font-semibold tracking-widest uppercase">Explore</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
