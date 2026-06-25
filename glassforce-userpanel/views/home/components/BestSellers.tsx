import Image from "next/image";
import Link from "next/link";
import { ShoppingCart, Heart } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Lumina Signature Ring",
    price: "₹1,499",
    image: "/images/bestseller-ring.png",
    badge: "Bestseller"
  },
  {
    id: 2,
    name: "Eternity Pearl Necklace",
    price: "₹2,299",
    image: "/images/category-necklaces.png",
    badge: "New Arrival"
  },
  {
    id: 3,
    name: "Classic Tennis Bracelet",
    price: "₹1,899",
    image: "/images/category-bracelets.png"
  },
  {
    id: 4,
    name: "Halo Drop Earrings",
    price: "₹1,199",
    image: "/images/category-earrings.png"
  }
];

export default function BestSellers() {
  return (
    <section className="w-full bg-white py-20 font-sans">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col items-center mb-12 space-y-4">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] tracking-wide text-center">
            Our Bestsellers
          </h2>
          <div className="w-16 h-[2px] bg-[#D4AF37]"></div>
          <p className="text-[#666666] text-sm md:text-base font-light text-center max-w-2xl">
            Discover the pieces our community loves the most. Hand-picked favourites for any occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group flex flex-col">
              <div className="relative h-[380px] w-full overflow-hidden rounded-lg mb-4 bg-[#F5F5F5]">
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-semibold tracking-wider uppercase text-[#1A1A1A]">
                    {product.badge}
                  </div>
                )}
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Quick Add Button on Hover */}
                <div className="absolute bottom-4 left-4 right-4 translate-y-[120%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10 flex gap-2">
                  <Link href={`/product-details?id=${product.id}`} className="flex-1 bg-white text-[#1A1A1A] font-semibold tracking-wide py-3 px-4 flex items-center justify-center gap-2 hover:bg-[#1A1A1A] hover:text-white transition-colors border border-transparent hover:border-white shadow-lg">
                    <ShoppingCart size={18} />
                    Add to Cart
                  </Link>
                  <Link href="/favorites" className="w-[48px] bg-white text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors border border-transparent hover:border-white shadow-lg flex items-center justify-center shrink-0">
                    <Heart size={18} />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <Link href={`/product-details?id=${product.id}`} className="inline-block">
                  <h3 className="text-lg font-serif text-[#1A1A1A] group-hover:text-[#D4AF37] transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-[#666666] font-medium tracking-wide">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center border border-[#1A1A1A] px-8 py-3.5 text-sm font-semibold tracking-widest text-[#1A1A1A] uppercase hover:bg-[#1A1A1A] hover:text-white transition-all duration-300"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
