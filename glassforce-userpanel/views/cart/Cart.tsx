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
  Tag,
  ChevronRight,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BMW5Img from "@/assests/images/Products/BMW 5 Series Windshield.png";

const promoSchema = z.object({
  promoCode: z.string().min(1, "Please enter a promo code"),
});

type PromoFormValues = z.infer<typeof promoSchema>;

// const COUPON_DISCOUNT_PERCENT = 10;
// const MILES_MEMBERSHIP_PRICE = 750;

export default function Cart() {
  const router = useRouter();

  // const [milesAdded, setMilesAdded] = useState(false);
  // const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  // const [couponError, setCouponError] = useState<string | null>(null);
  // const [showCouponInput, setShowCouponInput] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<PromoFormValues>({
    resolver: zodResolver(promoSchema),
    defaultValues: {
      promoCode: "",
    },
  });

  // const onPromoSubmit = (data: PromoFormValues) => {
  //   const code = data.promoCode.trim().toUpperCase();
  //   setAppliedCoupon(code);
  //   setCouponError(null);
  //   setShowCouponInput(false);
  // };

  // const removeCoupon = () => {
  //   setAppliedCoupon(null);
  //   setCouponError(null);
  //   setValue("promoCode", "");
  // };

  const { data: cartResponse, isLoading, isSuccess } = useGetCartQuery();
  const [removeFromCart] = useRemoveFromCartMutation();
  const [updateQuantity] = useUpdateQuantityMutation();

  const [cartItems, setCartItems] = useState<any[]>([]);

  React.useEffect(() => {
    if (isSuccess && cartResponse?.data) {
      setCartItems(
        cartResponse.data.items.map((item: any) => ({
          id: item.product.id,
          name: item.product.name,
          vehicle:
            item.product.compatibleModels?.[0]?.model?.name || "Any Vehicle",
          city: "Any City",
          service: "Standard Service",
          price: item.product.sellingPrice || item.product.mrp || 0,
          originalPrice: item.product.mrp || 0,
          quantity: item.quantity,
          image: item.product.images?.[0] || BMW5Img,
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
      // Optimistically update local state for a snappy UI
      setCartItems((items) => items.filter((item) => item.id !== id));
      // Call the API to remove the item from the backend
      await removeFromCart({ productId: id.toString() }).unwrap();
    } catch (error) {
      console.error("Failed to remove item:", error);
    }
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  // const couponDiscount = appliedCoupon
  //   ? Math.round(subtotal * (COUPON_DISCOUNT_PERCENT / 100))
  //   : 0;
  // const milesDiscount = milesAdded ? MILES_MEMBERSHIP_PRICE : 0;
  // const discountedSubtotal = subtotal - couponDiscount - milesDiscount;
  const discountedSubtotal = subtotal;
  const gst = discountedSubtotal * 0.18;
  const total = discountedSubtotal + gst;
  const advance = total * 0.2;

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans pb-28 lg:pb-20">
      <div className="bg-white border-b border-[#F0F0F0] py-6 w-full">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-center relative">
          {/* Stepper */}
          <div className="flex justify-center items-center w-full max-w-2xl text-[12px] md:text-[14px]">
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-2">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-[10px] md:text-xs">
                1
              </div>
              <span className="font-semibold text-[#122434] text-[10px] md:text-sm uppercase tracking-wider md:normal-case">
                Cart
              </span>
            </div>
            <div className="grow border-t border-[#E0E5ED] mx-2 md:mx-4 mt-[-15px] md:mt-0"></div>
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-2 opacity-60 md:opacity-100">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#E0E5ED] text-[#64748B] flex items-center justify-center font-bold text-[10px] md:text-xs">
                2
              </div>
              <span className="font-medium text-[#64748B] text-[10px] md:text-sm uppercase tracking-wider md:normal-case">
                Checkout
              </span>
            </div>
            <div className="grow border-t border-[#E0E5ED] mx-2 md:mx-4 mt-[-15px] md:mt-0"></div>
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-2 opacity-60 md:opacity-100">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#E0E5ED] text-[#64748B] flex items-center justify-center font-bold text-[10px] md:text-xs">
                3
              </div>
              <span className="font-medium text-[#64748B] text-[10px] md:text-sm uppercase tracking-wider md:normal-case">
                Done
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-8">
        {/* Back Button */}
        <button
          onClick={() => router.push("/product-details")}
          className="flex items-center text-[#64748B] hover:text-[#122434] text-sm font-medium mb-8 transition-colors"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to previous page
        </button>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Column - Cart Items */}
          <div className="flex-1 w-full lg:max-w-[65%] space-y-6">
            <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0]">
              <h1 className="text-[15px] md:text-[16px] font-bold text-[#122434] mb-6">
                Shopping Cart ({cartItems.length} items)
              </h1>

              {isLoading ? (
                <div className="text-center py-10 text-[#64748B]">
                  Loading cart...
                </div>
              ) : cartItems.length === 0 ? (
                <div className="text-center py-10 text-[#64748B]">
                  Your cart is empty.
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col sm:flex-row gap-5 p-5 border border-[#F0F0F0] rounded-[12px]"
                    >
                      {/* Product Image */}
                      <div className="w-[100px] h-[100px] bg-[#F8FAFC] rounded-[8px] border border-[#F1F5F9] flex items-center justify-center p-2 shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          height={500}
                          width={500}
                          className="w-full h-full object-contain mix-blend-multiply"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start gap-4">
                          <div className="space-y-1.5">
                            <h3 className="text-[14px] md:text-[15px] font-bold text-[#122434] leading-snug">
                              {item.name}
                            </h3>
                            <div className="space-y-0.5 mt-1">
                              <p className="text-[12px] text-[#64748B]">
                                <span className="font-medium">Vehicle:</span>{" "}
                                {item.vehicle}
                              </p>
                              <p className="text-[12px] text-[#64748B]">
                                <span className="font-medium">City:</span>{" "}
                                {item.city}
                              </p>
                              <p className="text-[12px] text-[#64748B]">
                                <span className="font-medium">Service:</span>{" "}
                                {item.service}
                              </p>
                            </div>
                          </div>
                          {/* Delete Button */}
                          <button
                            onClick={() => handleRemove(item.id)}
                            className="text-[#EF4444] hover:bg-red-50 p-2 rounded-md transition-colors shrink-0 -mt-1 -mr-2"
                          >
                            <Trash2 size={16} strokeWidth={2.5} />
                          </button>
                        </div>

                        <div className="flex items-end justify-between mt-5">
                          {/* Quantity Control */}
                          <div className="flex items-center border border-[#E2E8F0] rounded-[6px] overflow-hidden">
                            <button
                              onClick={() => handleDecrement(item.id)}
                              className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-50 text-[#64748B] transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <div className="w-8 h-8 flex items-center justify-center font-semibold text-[#122434] text-[13px] border-x border-[#E2E8F0] bg-white">
                              {item.quantity}
                            </div>
                            <button
                              onClick={() => handleIncrement(item.id)}
                              className="w-8 h-8 flex items-center justify-center bg-white hover:bg-gray-50 text-[#122434] transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <div className="text-[16px] font-bold text-[#122434] leading-none">
                              ₹
                              {(item.price * item.quantity).toLocaleString(
                                "en-IN",
                              )}
                            </div>
                            <div className="text-[11px] text-[#94A3B8] mt-1.5 font-medium">
                              ₹
                              {(
                                item.originalPrice || item.price
                              ).toLocaleString("en-IN")}{" "}
                              each
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Promo Code Section - COMMENTED OUT */}
            {/* <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0]">
              <h3 className="text-[15px] md:text-[16px] font-bold text-[#122434] mb-4">
                Apply Coupon
              </h3>

              {appliedCoupon ? (
                <div className="flex items-center justify-between bg-[#F0FDF4] border border-[#BBF7D0] rounded-[10px] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Tag size={15} className="text-[#16A34A]" />
                    <span className="text-[13px] font-bold text-[#16A34A]">
                      {appliedCoupon}
                    </span>
                    <span className="text-[12px] text-[#16A34A]">
                      — {COUPON_DISCOUNT_PERCENT}% off applied
                    </span>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-[#64748B] hover:text-[#EF4444] transition-colors"
                    aria-label="Remove coupon"
                  >
                    <X size={16} />
                  </button>
                </div>
              ) : showCouponInput ? (
                <form onSubmit={handleSubmit(onPromoSubmit)}>
                  <div className="flex flex-col sm:flex-row gap-3 mb-2">
                    <Input
                      {...register("promoCode")}
                      placeholder="Enter coupon code"
                      className={`h-[48px] bg-[#F8FAFC] focus-visible:ring-[#2563EB] focus-visible:ring-offset-0 rounded-[10px] uppercase ${errors.promoCode || couponError ? "border-red-500 focus-visible:ring-red-500" : "border-[#E2E8F0]"}`}
                    />
                    <Button
                      type="submit"
                      className="h-[48px] px-8 bg-[#133B6C] hover:bg-[#1E4A85] text-white rounded-[10px] font-bold text-[14px] shrink-0"
                    >
                      Apply
                    </Button>
                  </div>
                  {(errors.promoCode || couponError) && (
                    <p className="text-[12px] text-red-500 font-medium mt-1">
                      {couponError || errors.promoCode?.message}
                    </p>
                  )}
                </form>
              ) : (
                <button
                  onClick={() => setShowCouponInput(true)}
                  className="w-full flex items-center justify-between bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] px-4 h-[48px] text-[#2563EB] hover:bg-[#EFF6FF] transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <Tag size={15} />
                    <span className="text-[13px] font-semibold">
                      Apply Coupon
                    </span>
                  </div>
                  <ChevronRight size={16} />
                </button>
              )}
            </div> */}
          </div>

          {/* Right Column - Order Summary */}
          <div className="w-full lg:w-[32%] top-6 lg:sticky">
            <div className="bg-white rounded-[16px] p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0] space-y-6">
              <h2 className="text-[16px] font-semibold text-[#122434]">
                Order Summary
              </h2>

              {/* Miles Membership Card - COMMENTED OUT */}
              {/* <button
                onClick={() => setMilesAdded((prev) => !prev)}
                className="w-full flex items-center gap-4 bg-[#1E3A8A] hover:bg-[#1A3375] text-white rounded-[14px] px-5 py-4 transition-all"
              >
                <div className="w-10 h-10 bg-white/20 rounded-[10px] flex items-center justify-center shrink-0">
                  <Tag size={20} className="text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="text-[14px] font-bold leading-tight">
                    Miles Membership
                  </p>
                  <p className="text-[12px] text-white/80 mt-0.5">
                    ₹{MILES_MEMBERSHIP_PRICE} net annual savings
                  </p>
                </div>
                {milesAdded ? (
                  <div className="w-7 h-7 rounded-full bg-[#16A34A] flex items-center justify-center shrink-0">
                    <Check size={14} strokeWidth={3} className="text-white" />
                  </div>
                ) : (
                  <span className="text-[22px] font-light text-white/80 shrink-0">
                    +
                  </span>
                )}
              </button> */}

              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[13px] text-[#64748B]">
                    Subtotal ({cartItems.length}{" "}
                    {cartItems.length === 1 ? "Item" : "Items"})
                  </span>
                  <span className="text-[14px] font-medium text-[#122434]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* Coupon row - COMMENTED OUT */}
                {/* {appliedCoupon ? (
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-1.5">
                      <Tag size={13} className="text-[#16A34A]" />
                      <span className="text-[13px] text-[#16A34A] font-medium">
                        {appliedCoupon}
                      </span>
                      <button
                        onClick={removeCoupon}
                        className="text-[#94A3B8] hover:text-[#EF4444] transition-colors ml-0.5"
                        aria-label="Remove coupon"
                      >
                        <X size={13} />
                      </button>
                    </div>
                    <span className="text-[13px] font-medium text-[#16A34A]">
                      −₹{couponDiscount.toLocaleString("en-IN")}
                    </span>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setShowCouponInput(true);
                    }}
                    className="w-full flex items-center justify-between bg-[#F8FAFC] border border-[#E2E8F0] rounded-[10px] px-4 h-[44px] text-[#2563EB] hover:bg-[#EFF6FF] transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Tag size={14} />
                      <span className="text-[13px] font-semibold">
                        Apply Coupon
                      </span>
                    </div>
                    <ChevronRight size={15} />
                  </button>
                )} */}

                {/* Miles discount row - COMMENTED OUT */}
                {/* {milesAdded && (
                  <div className="flex justify-between items-center">
                    <span className="text-[13px] text-[#64748B]">
                      Miles Membership
                    </span>
                    <span className="text-[13px] font-medium text-[#16A34A]">
                      −₹{milesDiscount.toLocaleString("en-IN")}
                    </span>
                  </div>
                )} */}

                <div className="flex justify-between items-center">
                  <span className="text-[13px] text-[#64748B]">
                    Home Service Charge
                  </span>
                  <span className="text-[14px] font-medium text-[#16A34A]">
                    Free
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[13px] text-[#64748B]">GST (18%)</span>
                  <span className="text-[14px] font-medium text-[#122434]">
                    ₹
                    {gst.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F1F5F9] space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-[15px] font-semibold text-[#122434]">
                    Total
                  </span>
                  <span className="text-[16px] font-bold text-[#122434]">
                    ₹
                    {total.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>

                <div className="bg-[#EFF6FF] text-[#1E40AF] px-3 py-2.5 rounded-[8px] flex justify-between items-center">
                  <span className="text-[12px] font-medium">
                    Advance Payment (20%)
                  </span>
                  <span className="text-[13px] font-semibold text-[#2563EB]">
                    ₹
                    {advance.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>

              <Link
                href={cartItems.length === 0 ? "#" : "/cart/checkout"}
                className={`block w-full ${cartItems.length === 0 ? "pointer-events-none opacity-50" : ""}`}
              >
                <Button
                  disabled={cartItems.length === 0}
                  className="w-full h-[48px] bg-[#0F1040] hover:bg-[#1A1C60] text-white rounded-[6px] font-medium text-[13px] shadow-sm transition-all focus:ring-0 disabled:bg-[#9CA3AF] disabled:cursor-not-allowed"
                >
                  Proceed to Checkout
                </Button>
              </Link>

              {/* Info Callout */}
              <div className="bg-[#FEFCE8] border border-[#FEF08A] rounded-[8px] p-4 flex gap-3 text-left">
                <Info size={16} className="text-[#CA8A04] shrink-0 mt-0.5" />
                <p className="text-[11px] text-[#854D0E] leading-relaxed">
                  <span className="font-bold">Advance Payment Required:</span>{" "}
                  20% advance payment is mandatory to confirm your booking.{" "}
                  <br />
                  <br />
                  Remaining balance can be paid after service completion.
                </p>
              </div>

              {/* Value Props */}
              <div className="pt-4 space-y-3">
                {[
                  "Free installation within city limits",
                  "1-year warranty on windshield",
                  "OEM quality guaranteed",
                  "Same day service available",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <Check
                      size={16}
                      className="text-[#64748B] shrink-0 mt-0.5"
                    />
                    <span className="text-[13px] font-medium text-[#64748B]">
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
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#F1F5F9] px-4 py-3 z-50 flex items-center gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col shrink-0 w-[75px]">
          <span className="text-[9px] font-bold text-[#94A3B8] uppercase tracking-wide">
            Total
          </span>
          <span className="text-[13px] font-bold text-[#122434] leading-tight truncate">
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
            className="w-full h-[46px] bg-[#0F1040] hover:bg-[#1A1C60] text-white rounded-[10px] font-bold text-[13px] shadow-sm transition-all active:scale-95 disabled:bg-[#9CA3AF] disabled:cursor-not-allowed"
          >
            Proceed to Checkout
          </Button>
        </Link>
      </div>
    </div>
  );
}
