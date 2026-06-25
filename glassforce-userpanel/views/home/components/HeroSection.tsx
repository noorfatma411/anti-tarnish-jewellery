"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] overflow-hidden bg-[#FDFBF7] font-sans">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1599643478514-4a4207903ee4?q=80&w=2787&auto=format&fit=crop"
          alt="Premium Anti-Tarnish Jewellery"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Subtle overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full max-w-[1400px] mx-auto flex items-center px-6 md:px-12 lg:px-20">
        <div className="w-full max-w-xl space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-4">
            <p className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase text-sm">
              The Summer Collection
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-[1.1]">
              Radiance That <br />
              <span className="italic font-light">Lasts Forever</span>
            </h1>
            <p className="text-gray-200 text-lg md:text-xl font-light leading-relaxed max-w-lg">
              Discover our premium collection of anti-tarnish, water-resistant jewellery designed for your everyday elegance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
            <Link 
              href="/shop" 
              className="group relative inline-flex items-center justify-center bg-[#D4AF37] text-white px-8 py-4 text-sm font-semibold tracking-widest uppercase overflow-hidden transition-all hover:bg-[#b5952f]"
            >
              <span className="relative z-10 flex items-center gap-3">
                Shop Now
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
            
            <Link 
              href="/collections"
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold tracking-widest uppercase text-white border border-white hover:bg-white hover:text-[#1A1A1A] transition-all"
            >
              Explore Collections
            </Link>
          </div>
          
          <div className="flex items-center gap-8 pt-8 border-t border-white/20">
            <div className="flex flex-col">
              <span className="text-3xl font-serif text-white">18K</span>
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold mt-1">Gold Plated</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-serif text-white">100%</span>
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold mt-1">Waterproof</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-3xl font-serif text-white">Lifetime</span>
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold mt-1">Color Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
