"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { useAddToCartMutation, useGetCartQuery } from "@/service/api/cartApi";
import { toast } from "react-toastify";
import {
  ChevronRight,
  ShoppingCart,
  Layers,
  Heart,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useUser } from "@/components/provider/UserProvider";

export default function Shop() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const categoryParam = searchParams.get("category");

  const { user, refreshUser } = useUser();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [addToCart] = useAddToCartMutation();

  const { data: cartResponse } = useGetCartQuery();
  const apiCartProductIds = new Set(
    (cartResponse?.data?.items || []).map(
      (item: any) => item.product?._id || item.product?.id,
    )
  );

  const allCartIds = new Set([
    ...Array.from(apiCartProductIds),
    ...cartItems.map((i) => i.id),
  ]);

  const dummyProducts = [
    {
      id: "dummy-ring-1",
      name: "Classic Solitaire Diamond Ring",
      price: 85000,
      originalPrice: 95000,
      categoryName: "Rings",
      image: "/images/category-rings.png",
    },
    {
      id: "dummy-ring-2",
      name: "Vintage Gold Band",
      price: 45000,
      originalPrice: 50000,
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
      id: "dummy-neck-2",
      name: "Diamond Pendant Necklace",
      price: 95000,
      originalPrice: 110000,
      categoryName: "Necklaces",
      image: "/images/category-necklaces.png",
    },
    {
      id: "dummy-brace-1",
      name: "Sapphire Tennis Bracelet",
      price: 75000,
      originalPrice: 85000,
      categoryName: "Bracelets",
      image: "/images/category-bracelets.png",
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

  let displayProducts = [...dummyProducts];

  if (categoryParam) {
    const filterCat = categoryParam.toLowerCase();
    displayProducts = displayProducts.filter((p) => {
        const nameMatch = p.name?.toLowerCase().includes(filterCat);
        const catMatch = p.categoryName?.toLowerCase().includes(filterCat);
        return nameMatch || catMatch;
    });
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    displayProducts = displayProducts.filter((p) => 
      p.name?.toLowerCase().includes(q) || 
      p.categoryName?.toLowerCase().includes(q)
    );
  }

  const handleAddToCart = async (product: any) => {
    if (!user) {
      router.push(`/login?callbackUrl=${encodeURIComponent(pathname + '?' + searchParams.toString())}`);
      return;
    }
    try {
      await addToCart({ productId: product.id, quantity: 1 }).unwrap();
      toast.success("Added to your bag");
      refreshUser();
      setCartItems((prev) => {
        const exists = prev.find((item) => item.id === product.id);
        if (exists) return prev;
        return [...prev, product];
      });
    } catch (error: any) {
      console.error("Failed to add to cart:", error);
      toast.error(error?.data?.message || "Failed to add item to bag");
    }
  };

  const categoryTitle = categoryParam 
    ? categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1) 
    : "All Fine Jewelry";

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
          <Link
            href="/shop"
            className={`${!categoryParam ? "text-[#D4AF37]" : "text-white/60 hover:text-[#D4AF37]"} transition-colors`}
          >
            Collections
          </Link>
          {categoryParam && (
            <>
              <ChevronRight size={12} className="text-white/40" />
              <span className="text-[#D4AF37]">{categoryTitle}</span>
            </>
          )}
        </div>
      </div>

      {/* Hero Header */}
      <div className="w-full bg-transparent border-b border-[#E5E5E5]/50 py-8 md:py-12 text-center">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#1A1A1A] tracking-wide mb-4">
          {categoryTitle}
        </h1>
        <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto"></div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 mt-6 md:mt-8">
        
        {/* Search Bar */}
        <div className="mb-10 w-full">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-[#94A3B8]" />
            <Input
              placeholder="Search pieces..."
              className="pl-12 h-[52px] bg-white border border-[#E5E5E5] rounded-none text-[15px] focus-visible:ring-1 focus-visible:ring-[#D4AF37] placeholder:text-[#94A3B8] font-sans shadow-sm"
              onChange={(e) => setSearchQuery(e.target.value)}
              value={searchQuery}
            />
          </div>
        </div>

        {displayProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {displayProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => handleAddToCart(product)}
                isInCart={allCartIds.has(product.id)}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white p-16 border border-[#E5E5E5] flex flex-col items-center justify-center text-center gap-6">
            <div className="w-16 h-16 rounded-full bg-[#F5F5F5] flex items-center justify-center text-[#1A1A1A]">
              <Layers size={28} />
            </div>
            <div className="space-y-2">
              <h3 className="text-2xl font-serif text-[#1A1A1A]">
                No Pieces Found
              </h3>
              <p className="text-[#666666] max-w-md mx-auto">
                We couldn't find any {categoryParam ? `${categoryParam} ` : "jewelry "} 
                matching your selection at the moment.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Floating Cart Button for Mobile (If items in cart) */}
      {allCartIds.size > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E5E5] px-6 py-4 z-50 flex items-center justify-between shadow-[0_-4px_20px_rgba(0,0,0,0.05)] md:hidden">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-[#666666] uppercase tracking-widest">
              Shopping Bag
            </span>
            <span className="text-sm font-bold text-[#1A1A1A]">
              {allCartIds.size} {allCartIds.size === 1 ? "Item" : "Items"}
            </span>
          </div>
          <Link href="/cart">
            <Button className="h-12 bg-[#1A1A1A] hover:bg-[#D4AF37] text-white rounded-none font-bold text-xs uppercase tracking-widest px-8 transition-all">
              View Bag
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}

function ProductCard({
  product,
  onAddToCart,
  isInCart,
}: {
  product: any;
  onAddToCart: () => void;
  isInCart: boolean;
}) {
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
            Add to Bag
          </Button>
          <Button
            variant="outline"
            className="w-10 h-10 bg-white border-none rounded-none text-[#1A1A1A] hover:text-[#D4AF37] p-0 flex items-center justify-center shrink-0"
            onClick={(e) => {
              e.stopPropagation();
              router.push("/favorites");
            }}
          >
            <Heart size={18} />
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
