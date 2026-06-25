import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Signature Rings",
    image: "https://images.unsplash.com/photo-1605100804763-247f66129865?q=80&w=2787&auto=format&fit=crop",
    link: "/shop?category=rings"
  },
  {
    id: 2,
    name: "Elegant Necklaces",
    image: "https://images.unsplash.com/photo-1599643478524-fb524b071725?q=80&w=2787&auto=format&fit=crop",
    link: "/shop?category=necklaces"
  },
  {
    id: 3,
    name: "Classic Bracelets",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=2940&auto=format&fit=crop",
    link: "/shop?category=bracelets"
  },
  {
    id: 4,
    name: "Statement Earrings",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=2787&auto=format&fit=crop",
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              href={category.link}
              className="group relative h-[400px] overflow-hidden rounded-lg block"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <h3 className="text-2xl font-serif text-white tracking-wide">
                  {category.name}
                </h3>
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight className="text-white w-5 h-5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
