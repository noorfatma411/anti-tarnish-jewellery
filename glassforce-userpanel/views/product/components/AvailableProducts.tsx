"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Search, X, ShoppingCart } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

// Static premium jewelry data for the presentation
const jewelryProducts = [
  {
    id: "p1",
    name: "Lumina Signature Ring",
    category: "Rings",
    code: "LUM-RG-01",
    price: "1,499",
    image: "/images/bestseller-ring.png",
  },
  {
    id: "p2",
    name: "Eternity Pearl Necklace",
    category: "Necklaces",
    code: "LUM-NK-02",
    price: "2,299",
    image: "/images/category-necklaces.png",
  },
  {
    id: "p3",
    name: "Classic Tennis Bracelet",
    category: "Bracelets",
    code: "LUM-BR-03",
    price: "1,899",
    image: "/images/category-bracelets.png",
  },
  {
    id: "p4",
    name: "Halo Drop Earrings",
    category: "Earrings",
    code: "LUM-ER-04",
    price: "1,199",
    image: "/images/category-earrings.png",
  },
  {
    id: "p5",
    name: "Vintage Gold Band",
    category: "Rings",
    code: "LUM-RG-05",
    price: "1,299",
    image: "/images/category-rings.png",
  },
  {
    id: "p6",
    name: "Layered Chain Necklace",
    category: "Necklaces",
    code: "LUM-NK-06",
    price: "2,599",
    image: "/images/category-necklaces.png",
  },
  {
    id: "p7",
    name: "Minimalist Cuff",
    category: "Bracelets",
    code: "LUM-BR-07",
    price: "1,499",
    image: "/images/category-bracelets.png",
  },
  {
    id: "p8",
    name: "Crystal Studs",
    category: "Earrings",
    code: "LUM-ER-08",
    price: "899",
    image: "/images/category-earrings.png",
  },
];

const categories = ["All", "Rings", "Necklaces", "Bracelets", "Earrings"];

interface AvailableProductsProps {
  onViewDetails?: (product: any) => void;
}

export default function AvailableProducts({ onViewDetails }: AvailableProductsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return jewelryProducts.filter((product) => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            product.code.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === "All" || product.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  return (
    <section className="w-full bg-[#FDFBF7] py-8 font-sans min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        
        {/* Filters Strip */}
        <div className="bg-white p-6 rounded-none shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-[#F0F0F0] flex flex-col gap-6 mb-12 w-full">
          {/* Top row: Search */}
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94A3B8]" size={18} />
            <Input
              placeholder="Search by product name or code..."
              className="pl-12 h-12 bg-[#FDFBF7] border-[#F0F0F0] text-sm font-medium rounded-none focus-visible:ring-1 focus-visible:ring-[#D4AF37] w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#1A1A1A]"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Bottom row: Category Filter */}
          <div className="flex flex-wrap items-center gap-3">
            <label className="text-xs font-bold text-[#666666] uppercase tracking-widest mr-2">
              Category:
            </label>
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 text-xs font-semibold tracking-wider uppercase transition-all duration-300 border ${
                    isActive
                      ? "bg-[#1A1A1A] text-white border-[#1A1A1A]"
                      : "bg-transparent text-[#666666] border-[#E5E5E5] hover:border-[#1A1A1A] hover:text-[#1A1A1A]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-8 border-b border-[#F0F0F0] pb-4">
            <h2 className="text-xl font-serif text-[#1A1A1A]">{activeCategory === "All" ? "All Products" : activeCategory}</h2>
            <span className="text-xs font-semibold text-[#666666] uppercase tracking-widest">{filteredProducts.length} Items</span>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
                <div key={product.id} className="group flex flex-col">
                    {/* Image Container */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-none mb-4 bg-[#F5F5F5] border border-transparent group-hover:border-[#D4AF37]/30 transition-all duration-500">
                        <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500"></div>
                        
                        {/* Quick Action Button */}
                        <div className="absolute bottom-4 left-4 right-4 translate-y-[120%] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-10">
                            <Link href={`/product-details?id=${product.id}`} className="w-full bg-[#1A1A1A] text-white font-semibold tracking-wide py-3.5 px-4 flex items-center justify-center gap-2 hover:bg-[#D4AF37] transition-colors shadow-lg">
                                <ShoppingCart size={16} />
                                <span className="text-xs uppercase tracking-widest">Add to Cart</span>
                            </Link>
                        </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex flex-col space-y-1.5 mt-2 text-center">
                        <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
                            {product.category} • {product.code}
                        </span>
                        <h3 className="text-base font-serif text-[#1A1A1A] group-hover:text-[#D4AF37] transition-colors">
                            {product.name}
                        </h3>
                        <p className="text-[#1A1A1A] font-bold tracking-wide">
                            ₹{product.price}
                        </p>
                    </div>
                </div>
            ))}
            </div>
        ) : (
            <div className="flex flex-col items-center justify-center py-32 text-center bg-white border border-[#F0F0F0]">
                <Search size={40} className="text-[#E5E5E5] mb-4" />
                <p className="text-lg font-serif text-[#1A1A1A]">No pieces found</p>
                <p className="text-sm text-[#666666] mt-2">Try adjusting your category or search terms.</p>
                <button 
                    onClick={() => {setSearchTerm(""); setActiveCategory("All");}}
                    className="mt-6 px-6 py-2.5 bg-[#1A1A1A] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#D4AF37] transition-colors"
                >
                    Clear Filters
                </button>
            </div>
        )}

      </div>
    </section>
  );
}
