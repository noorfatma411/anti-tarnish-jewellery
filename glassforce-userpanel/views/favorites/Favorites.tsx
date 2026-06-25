"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Heart, HeartCrack } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Favorites() {
  const router = useRouter();

  // Dummy favorite products for presentation
  const dummyFavorites = [
    {
      id: "dummy-ring-1",
      name: "Classic Solitaire Diamond Ring",
      price: 85000,
      originalPrice: 95000,
      categoryName: "Rings",
      image: "/images/category-rings.png",
    },
    {
      id: "dummy-neck-1",
      name: "Pearl Cascade Necklace",
      price: 125000,
      originalPrice: 140000,
      categoryName: "Necklaces",
      image: "/images/category-necklaces.png",
    },
    {
      id: "dummy-ear-1",
      name: "Emerald Drop Earrings",
      price: 55000,
      originalPrice: 65000,
      categoryName: "Earrings",
      image: "/images/category-earrings.png",
    },
  ];

  return (
    <div className="w-full bg-[#FDF2F6] font-sans pb-28 lg:pb-20 min-h-screen">
      {/* Secondary Header / Breadcrumb Bar */}
      <div className="bg-[#1A1A1A] w-full py-4 text-white font-serif">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 text-[12px] flex items-center gap-3 tracking-widest uppercase">
          <Link
            href="/"
            className="text-white/60 hover:text-[#D4AF37] transition-colors"
          >
            Home
          </Link>
          <ChevronRight size={12} className="text-white/40" />
          <span className="text-[#D4AF37]">Favorites</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="w-full bg-transparent border-b border-[#E5E5E5]/50 py-8 md:py-12 text-center">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] tracking-wide mb-4">
          My Favorites
        </h1>
        <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 mt-6 md:mt-10">
        {dummyFavorites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {dummyFavorites.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white p-16 border border-[#E5E5E5] flex flex-col items-center justify-center text-center gap-6">
            <div className="w-16 h-16 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#1A1A1A]">
              <HeartCrack size={28} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-serif text-[#1A1A1A]">
                No Favorites Yet
              </h3>
              <p className="text-[#666666] max-w-md mx-auto">
                You haven't added any jewelry pieces to your favorites. Explore our shop to find something you love.
              </p>
            </div>
            <Button
              onClick={() => router.push("/shop")}
              className="mt-4 bg-[#1A1A1A] hover:bg-[#D4AF37] text-white rounded-none font-bold px-8"
            >
              Discover Jewelry
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: any }) {
  const router = useRouter();
  
  return (
    <div className="group bg-white border border-[#E5E5E5] hover:border-[#D4AF37]/40 transition-colors relative flex flex-col h-full cursor-pointer" onClick={() => router.push(`/product-details?id=${product.id}`)}>
      {/* Image Container */}
      <div className="relative w-full aspect-square bg-[#F5F5F5] overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 mix-blend-multiply"
        />
        {/* Quick Add overlay */}
        <div className="absolute bottom-4 left-4 right-4 translate-y-[120%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10 flex gap-2">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              router.push(`/product-details?id=${product.id}`);
            }}
            className="flex-1 bg-[#1A1A1A] hover:bg-[#D4AF37] text-white rounded-none text-xs uppercase tracking-widest h-10 font-bold"
          >
            View Details
          </Button>
          <Button
            variant="outline"
            className="w-10 h-10 bg-white border-none rounded-none text-[#D4AF37] hover:text-[#1A1A1A] p-0 flex items-center justify-center shrink-0"
            onClick={(e) => {
              e.stopPropagation();
              // Remove logic would go here
            }}
          >
            <Heart size={18} fill="currentColor" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest mb-2">
          {product.categoryName}
        </p>
        <h3 className="text-lg font-serif text-[#1A1A1A] leading-tight group-hover:text-[#D4AF37] transition-colors line-clamp-2">
          {product.name}
        </h3>

        <div className="mt-auto pt-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-base font-bold text-[#1A1A1A]">
              ₹{product.price.toLocaleString("en-IN")}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#94A3B8] line-through">
                ₹{product.originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
