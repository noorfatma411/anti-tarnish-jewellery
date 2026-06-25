import React from 'react';
import Image from 'next/image';

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans">
      
      {/* Hero Section */}
      <section className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/about-hero.png"
            alt="Lumina Premium Jewellery"
            fill
            priority
            className="object-cover object-[50%_35%]"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <p className="text-[#D4AF37] font-semibold tracking-[0.3em] uppercase text-sm mb-4">Our Story</p>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
            Elegance That <br /> 
            <span className="italic font-light">Endures Time</span>
          </h1>
          <p className="text-gray-100 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            Redefining everyday luxury with pieces that match your radiance, without the worry of fading.
          </p>
        </div>
      </section>

      {/* The Lumina Promise - Split Layout */}
      <section className="py-12 md:py-16 px-6 md:px-12 lg:px-20 max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="w-full lg:w-1/2 space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000 delay-200">
            <div>
              <span className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase text-xs">The Promise</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] mt-3 leading-tight">
                100% Anti-Tarnish & Waterproof
              </h2>
            </div>
            
            <div className="w-16 h-px bg-[#D4AF37]"></div>
            
            <p className="text-[#1A1A1A]/70 text-lg leading-relaxed font-light">
              We believe that your favorite pieces shouldn't have to wait for special occasions. That's why every piece of Lumina jewellery is crafted using a proprietary bonding process with 18K gold.
            </p>
            <p className="text-[#1A1A1A]/70 text-lg leading-relaxed font-light">
              Shower in it, swim in it, and sweat in it. Our anti-tarnish technology ensures that your jewellery maintains its brilliant color and shine, no matter where life takes you. Say goodbye to the green tint and hello to lifelong radiance.
            </p>
          </div>

          <div className="w-full lg:w-1/2 relative h-[500px] lg:h-[600px] rounded-sm overflow-hidden group">
            <Image
              src="/images/about-waterproof.png"
              alt="Waterproof Jewellery Close-up"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-12 md:py-20 px-6 md:px-12 lg:px-20 bg-white">
        <div className="max-w-[1400px] mx-auto flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="w-full lg:w-1/2 relative h-[500px] lg:h-[600px] rounded-sm overflow-hidden group">
            <Image
              src="/images/about-collection.png"
              alt="Artisan Crafted Jewellery"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
          </div>

          <div className="w-full lg:w-1/2 space-y-8">
            <div>
              <span className="text-[#D4AF37] font-semibold tracking-[0.2em] uppercase text-xs">Our Craft</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] mt-3 leading-tight">
                Designed for the <br/><span className="italic">Modern Muse</span>
              </h2>
            </div>
            
            <div className="w-16 h-px bg-[#D4AF37]"></div>
            
            <p className="text-[#1A1A1A]/70 text-lg leading-relaxed font-light">
              Every ring, necklace, and bracelet is thoughtfully designed to be stacked, layered, and mixed to create a look that is uniquely yours. We focus on minimalist, timeless designs that elevate your everyday style.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-[#D4AF37]/20">
              <div>
                <h4 className="font-serif text-2xl text-[#1A1A1A] mb-2">18K</h4>
                <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Gold Plated</p>
              </div>
              <div>
                <h4 className="font-serif text-2xl text-[#1A1A1A] mb-2">316L</h4>
                <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Stainless Steel</p>
              </div>
              <div>
                <h4 className="font-serif text-2xl text-[#1A1A1A] mb-2">0%</h4>
                <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Nickel or Lead</p>
              </div>
              <div>
                <h4 className="font-serif text-2xl text-[#1A1A1A] mb-2">100%</h4>
                <p className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Hypoallergenic</p>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6 text-center bg-[#1A1A1A] text-white">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold">Ready to shine?</h2>
          <p className="text-gray-400 font-light text-lg">
            Explore our latest collections and find your new everyday signatures.
          </p>
          <div className="pt-4">
            <a 
              href="/shop" 
              className="inline-block bg-[#D4AF37] text-white px-10 py-4 text-sm font-semibold tracking-widest uppercase transition-all hover:bg-[#b5952f]"
            >
              Shop the Collection
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
