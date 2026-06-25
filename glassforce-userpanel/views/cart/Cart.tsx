"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGetCartQuery, useRemoveFromCartMutation, useUpdateQuantityMutation } from "@/service/api/cartApi";
import {
  ArrowLeft,
  Trash2,
  Minus,
  Plus,
  Info,
  Check,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import BestsellerRing from "@/assests/images/Products/BMW 5 Series Windshield.png";

export default function Cart() {
  const router = useRouter();

  const { data: cartResponse, isLoading, isSuccess } = useGetCartQuery();
  const [removeFromCart] = useRemoveFromCartMutation();
  const [updateQuantity] = useUpdateQuantityMutation();

  const [cartItems, setCartItems] = useState<any[]>([]);

  React.useEffect(() => {
    if (isSuccess && cartResponse?.data) {
      setCartItems(
        cartResponse.data.items.map((item: any) => ({
          id: item.product.id || item.product._id,
          name: item.product.name,
          category: item.product.category?.name || "Fine Jewelry",
          code: item.product.sku || "LUM-JWL",
          price: item.product.sellingPrice || item.product.basePrice || item.product.mrp || 0,
          originalPrice: item.product.mrp || 0,
          quantity: item.quantity,
          image: item.product.images?.[0] || item.product.thumbnail || "/images/bestseller-ring.png",
        })),
      );
    }
  }, [isSuccess, cartResponse]);

  const handleIncrement = async (id: number) => {
    const itemToUpdate = cartItems.find((item) => item.id === id);
    if (!itemToUpdate) return;
    
    const newQuantity = itemToUpdate.quantity + 1;
    
    // Optimistic update
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item,
      ),
    );

    try {
      await updateQuantity({ productId: id.toString(), quantity: newQuantity }).unwrap();
    } catch (error) {
      console.error("Failed to update quantity:", error);
      // Revert on error
      setCartItems((items) =>
        items.map((item) =>
          item.id === id ? { ...item, quantity: itemToUpdate.quantity } : item,
        ),
      );
    }
  };

  const handleDecrement = async (id: number) => {
    const itemToUpdate = cartItems.find((item) => item.id === id);
    if (!itemToUpdate || itemToUpdate.quantity <= 1) return;
    
    const newQuantity = itemToUpdate.quantity - 1;
    
    // Optimistic update
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item,
      ),
    );

    try {
      await updateQuantity({ productId: id.toString(), quantity: newQuantity }).unwrap();
    } catch (error) {
      console.error("Failed to update quantity:", error);
      // Revert on error
      setCartItems((items) =>
        items.map((item) =>
          item.id === id ? { ...item, quantity: itemToUpdate.quantity } : item,
        ),
      );
    }
  };

  const handleRemove = async (id: number) => {
    try {
      setCartItems((items) => items.filter((item) => item.id !== id));
      await removeFromCart({ productId: id.toString() }).unwrap();
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const gst = subtotal * 0.03; // Jewelry GST is typically 3% in India
  const total = subtotal + gst;

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-28 lg:pb-20">
      <div className="bg-white border-b border-[#E5E5E5] py-6 w-full shadow-sm">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-center relative">
          {/* Luxury Stepper */}
          <div className="flex justify-center items-center w-full max-w-xl text-[12px] md:text-[14px]">
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-3">
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-none bg-[#1A1A1A] text-white flex items-center justify-center font-bold text-[10px] md:text-xs">
                1
              </div>
              <span className="font-serif font-bold text-[#1A1A1A] text-[10px] md:text-sm uppercase tracking-widest md:normal-case">
                Bag
              </span>
            </div>
            <div className="grow border-t border-[#E5E5E5] mx-2 md:mx-6 mt-[-15px] md:mt-0"></div>
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-3 opacity-40">
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-none bg-[#F5F5F5] text-[#666666] flex items-center justify-center font-bold text-[10px] md:text-xs border border-[#E5E5E5]">
                2
              </div>
              <span className="font-serif font-medium text-[#666666] text-[10px] md:text-sm uppercase tracking-widest md:normal-case">
                Checkout
              </span>
            </div>
            <div className="grow border-t border-[#E5E5E5] mx-2 md:mx-6 mt-[-15px] md:mt-0"></div>
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-3 opacity-40">
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-none bg-[#F5F5F5] text-[#666666] flex items-center justify-center font-bold text-[10px] md:text-xs border border-[#E5E5E5]">
                3
              </div>
              <span className="font-serif font-medium text-[#666666] text-[10px] md:text-sm uppercase tracking-widest md:normal-case">
                Done
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pt-10">
        <button
          onClick={() => router.push("/shop")}
          className="flex items-center text-[#666666] hover:text-[#1A1A1A] text-xs font-semibold tracking-widest uppercase mb-8 transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" />
          Continue Shopping
        </button>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Left Column - Cart Items */}
          <div className="flex-1 w-full lg:max-w-[65%]">
            <div className="bg-white p-6 md:p-10 border border-[#E5E5E5]">
              <h1 className="text-2xl font-serif text-[#1A1A1A] mb-8">
                Your Shopping Bag ({cartItems.length})
              </h1>

              {isLoading ? (
                <div className="text-center py-16 text-[#666666] font-serif">
                  Preparing your bag...
                </div>
              ) : cartItems.length === 0 ? (
                <div className="text-center py-20 flex flex-col items-center">
                  <span className="text-[#666666] font-serif text-lg mb-6">Your shopping bag is empty.</span>
                  <Link href="/shop" className="bg-[#1A1A1A] text-white px-8 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] transition-all">
                    Discover Pieces
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row gap-6 pb-6 border-b border-[#E5E5E5] last:border-0 last:pb-0"
                    >
                      {/* Product Image */}
                      <div className="w-[120px] h-[120px] bg-[#F5F5F5] flex items-center justify-center shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          height={500}
                          width={500}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div className="flex justify-between items-start gap-4">
                          <div className="space-y-1">
                            <h3 className="text-lg font-serif text-[#1A1A1A] leading-snug group-hover:text-[#D4AF37] transition-colors">
                              {item.name}
                            </h3>
                            <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest mt-1">
                              {item.category} • {item.code}
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemove(item.id)}
                            className="text-[#94A3B8] hover:text-[#EF4444] p-2 transition-colors shrink-0 -mr-2"
                          >
                            <Trash2 size={16} strokeWidth={2} />
                          </button>
                        </div>

                        <div className="flex items-end justify-between mt-6">
                          {/* Quantity Control */}
                          <div className="flex items-center border border-[#E5E5E5] bg-[#FDFBF7]">
                            <button
                              onClick={() => handleDecrement(item.id)}
                              className="w-9 h-9 flex items-center justify-center text-[#1A1A1A] hover:bg-[#E5E5E5] hover:text-[#1A1A1A] transition-colors"
                            >
                              <Minus size={14} strokeWidth={2} />
                            </button>
                            <div className="w-10 h-9 flex items-center justify-center font-semibold text-[#1A1A1A] text-[13px] border-x border-[#E5E5E5] bg-white">
                              {item.quantity}
                            </div>
                            <button
                              onClick={() => handleIncrement(item.id)}
                              className="w-9 h-9 flex items-center justify-center text-[#1A1A1A] hover:bg-[#E5E5E5] hover:text-[#1A1A1A] transition-colors"
                            >
                              <Plus size={14} strokeWidth={2} />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <div className="text-lg font-bold text-[#1A1A1A] leading-none">
                              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </div>
                            {item.originalPrice > item.price && (
                              <div className="text-[11px] text-[#94A3B8] mt-1.5 font-medium line-through">
                                ₹{(item.originalPrice).toLocaleString("en-IN")}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="w-full lg:w-[35%] top-6 lg:sticky">
            <div className="bg-white p-8 border border-[#E5E5E5] space-y-8">
              <h2 className="text-xl font-serif text-[#1A1A1A] border-b border-[#E5E5E5] pb-4">
                Order Summary
              </h2>

              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-[13px] font-semibold tracking-wider uppercase text-[#666666]">
                    Subtotal
                  </span>
                  <span className="text-[14px] font-bold text-[#1A1A1A]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-[13px] font-semibold tracking-wider uppercase text-[#666666]">
                    Shipping
                  </span>
                  <span className="text-[13px] font-bold text-[#D4AF37]">
                    Complimentary
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[13px] font-semibold tracking-wider uppercase text-[#666666]">
                    GST (3%)
                  </span>
                  <span className="text-[14px] font-bold text-[#1A1A1A]">
                    ₹{gst.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E5E5E5] space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-serif font-bold text-[#1A1A1A]">
                    Total
                  </span>
                  <span className="text-xl font-bold text-[#1A1A1A]">
                    ₹{total.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>

                <Link
                  href={cartItems.length === 0 ? "#" : "/cart/checkout"}
                  className={`block w-full ${cartItems.length === 0 ? "pointer-events-none opacity-50" : ""}`}
                >
                  <Button
                    disabled={cartItems.length === 0}
                    className="w-full h-14 bg-[#1A1A1A] hover:bg-[#D4AF37] text-white rounded-none font-bold text-xs uppercase tracking-widest transition-all focus:ring-0 disabled:bg-[#9CA3AF] disabled:cursor-not-allowed"
                  >
                    Proceed to Checkout
                  </Button>
                </Link>
              </div>

              {/* Value Props */}
              <div className="pt-6 space-y-4 border-t border-[#E5E5E5]">
                {[
                  "Complimentary Secure Shipping",
                  "Certificate of Authenticity Included",
                  "Lifetime Exchange Policy",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <ShieldCheck
                      size={16}
                      className="text-[#D4AF37] shrink-0"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E5E5] px-6 py-4 z-50 flex items-center gap-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col shrink-0">
          <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
            Total
          </span>
          <span className="text-base font-bold text-[#1A1A1A] leading-tight truncate">
            ₹
            {total.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
        <Link
          href={cartItems.length === 0 ? "#" : "/cart/checkout"}
          className={`flex-1 min-w-0 ${cartItems.length === 0 ? "pointer-events-none opacity-50" : ""}`}
        >
          <Button
            disabled={cartItems.length === 0}
            className="w-full h-12 bg-[#1A1A1A] hover:bg-[#D4AF37] text-white rounded-none font-bold text-xs uppercase tracking-widest transition-all active:scale-95 disabled:bg-[#9CA3AF] disabled:cursor-not-allowed"
          >
            Checkout
          </Button>
        </Link>
      </div>
    </div>
  );
}
