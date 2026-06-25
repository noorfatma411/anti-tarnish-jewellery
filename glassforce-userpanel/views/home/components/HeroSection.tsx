"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

export default function HeroSection() {
  const backgroundImages = [
    "/images/new_hero_1.png",
    "/images/new_hero_2.png",
    "/images/new_hero_3.png",
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[95vh] min-h-[750px] overflow-hidden bg-[#FDFBF7] font-sans">

      {/* Background Image Carousel */}
      <div className="absolute inset-0 z-0 bg-black">
        {backgroundImages.map((src, index) => (
          <Image
            key={src}
            src={src}
            alt="Premium Anti-Tarnish Jewellery"
            fill
            priority={index === 0}
            className={`object-cover object-[50%_35%] transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
          />
        ))}
        {/* Gradient overlay: Dark on the left for text readability, clear on the right for the model */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent w-full md:w-3/4 lg:w-2/3"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full h-full max-w-[1400px] mx-auto flex items-center justify-start px-6 md:px-12 lg:px-20 text-left">
        <div className="w-full max-w-xl space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
          <div className="space-y-4 text-left">
            <p className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase text-xs md:text-sm">
              The Summer Collection
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.1]">
              Radiance That <br />
              <span className="italic font-light">Lasts Forever</span>
            </h1>
            <p className="text-gray-200 text-base md:text-lg font-light leading-relaxed max-w-lg">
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
              href="/about-us"
              className="inline-flex items-center justify-center px-8 py-4 text-sm font-semibold tracking-widest uppercase text-white border border-white hover:bg-white hover:text-[#1A1A1A] transition-all"
            >
              About Us
            </Link>
          </div>

          <div className="flex items-center gap-6 sm:gap-8 pt-8 border-t border-white/20">
            <div className="flex flex-col text-left">
              <span className="text-2xl sm:text-3xl font-serif text-white">18K</span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold mt-1">Gold Plated</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col text-left">
              <span className="text-2xl sm:text-3xl font-serif text-white">100%</span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold mt-1">Waterproof</span>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex flex-col text-left">
              <span className="text-2xl sm:text-3xl font-serif text-white">Lifetime</span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold mt-1">Color Guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
