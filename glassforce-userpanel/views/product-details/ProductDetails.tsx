"use client";

import React from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useGetProductByIdQuery } from "@/service/api/productApi";
import { useAddToCartMutation } from "@/service/api/cartApi";
import { useUser } from "@/components/provider/UserProvider";
import { toast } from "react-toastify";
import {
  ArrowLeft,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Info,
  ShoppingCart,
  Calendar,
  ChevronRight,
  Search,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import BMW5Img from "@/assests/images/Products/BMW 5 Series Windshield.png";

interface ProductDetailsProps {
  product?: any;
  onBack: () => void;
}

export default function ProductDetails({ onBack }: ProductDetailsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const { user, refreshUser } = useUser();

  const {
    data: apiResponse,
    isLoading,
    isError,
    refetch,
  } = useGetProductByIdQuery(id as string, { skip: !id });
  const apiProduct = apiResponse?.data;

  const [addToCart, { isLoading: isAddingToCart }] = useAddToCartMutation();

  const [isBooking, setIsBooking] = React.useState(false);

  const handleAddToCart = async () => {
    if (!id) return;
    if (!user) {
      router.push(`/login?callbackUrl=/product-details?id=${id}`);
      return;
    }
    try {
      await addToCart({ productId: id as string, quantity: 1 }).unwrap();
      toast.success("Item added to cart successfully!");
      refetch();
      refreshUser();
      router.push("/cart");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to add item to cart");
    }
  };

  const handleBookNow = async () => {
    if (!id) return;
    if (!user) {
      router.push(`/login?callbackUrl=/product-details?id=${id}`);
      return;
    }

    if (apiProduct?.inCart) {
      router.push("/cart/checkout");
      return;
    }

    try {
      setIsBooking(true);
      await addToCart({ productId: id as string, quantity: 1 }).unwrap();
      toast.success("Item added to cart successfully!");
      refetch();
      refreshUser();
      router.push("/cart/checkout");
    } catch (error: any) {
      toast.error(error?.data?.message || "Failed to initiate booking");
    } finally {
      setIsBooking(false);
    }
  };

  const rawBasePrice = apiProduct?.basePrice || 0;
  const rawOriginalPrice =
    apiProduct?.mrp || (rawBasePrice ? rawBasePrice + 2000 : 0);
  const savings =
    rawOriginalPrice > rawBasePrice ? rawOriginalPrice - rawBasePrice : 0;

  // Static fallback if API doesn't have the product (useful for presentation)
  const staticFallback = {
    name: "Eternity Pearl Necklace",
    type: "Necklaces",
    code: "LUM-NK-02",
    price: "2,299",
    originalPrice: "2,799",
    savings: "500",
    discount: "18% off",
    description: "A timeless piece featuring a luminous freshwater pearl suspended from a delicate 18K gold-plated chain. Perfect for both everyday elegance and special occasions.",
    image: "/images/category-necklaces.png",
    models: "",
    features: [
      "18K Gold Plated",
      "Genuine Freshwater Pearl",
      "Hypoallergenic & Lead-Free",
      "Adjustable Chain Length"
    ],
    certifications: "",
    warranty: "6 Months",
    serviceTime: "",
    sensors: "",
    includedItems: [
      "Eternity Pearl Necklace",
      "Premium Velvet Pouch",
      "Care Instructions Card",
      "Authenticity Certificate"
    ],
    highlights: [
      "Handcrafted with precision",
      "Water-resistant for daily wear",
      "Anti-tarnish coating"
    ],
    rating: 4.8,
    reviews: 1250,
  };

  // Merge passed product or URL product with defaults so UI remains consistent
  const displayProduct = {
    name: apiProduct?.name || staticFallback.name,
    type: apiProduct?.category?.name || staticFallback.type,
    code: apiProduct?.sku || staticFallback.code,
    price: rawBasePrice ? rawBasePrice.toLocaleString() : staticFallback.price,
    originalPrice: rawOriginalPrice ? rawOriginalPrice.toLocaleString() : staticFallback.originalPrice,
    savings: savings > 0 ? savings.toLocaleString() : staticFallback.savings,
    discount: apiProduct?.discount ? `${apiProduct.discount}% off` : staticFallback.discount,
    description: apiProduct?.description || staticFallback.description,
    image: apiProduct?.images?.[0] || apiProduct?.thumbnail || staticFallback.image,
    models: apiProduct?.compatibleModels?.map((cm: any) => cm?.model?.name).join(", ") || staticFallback.models,
    features: apiProduct?.features || staticFallback.features,
    certifications: apiProduct?.certifications || staticFallback.certifications,
    warranty: apiProduct?.warranty || staticFallback.warranty,
    serviceTime: apiProduct?.serviceTime || staticFallback.serviceTime,
    sensors: apiProduct?.sensors || staticFallback.sensors,
    includedItems: apiProduct?.includedItems || staticFallback.includedItems,
    highlights: apiProduct?.highlights || staticFallback.highlights,
    rating: 4.8,
    reviews: 1250,
  };

  return (
    <div className="w-full bg-[#f9fafb] font-sans pb-20">
      {/* Breadcrumb & Navigation */}
      <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-6 md:pt-12 pb-6">
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-start">
          {/* Left Column - Product Info */}
          <div className="flex-1 w-full lg:max-w-[65%] space-y-6">
            {/* Main Product Card */}
            <div className="bg-white rounded-[12px] p-6 shadow-[0_4px_15px_rgba(0,0,0,0.04)] border border-[#F0F0F0] flex flex-col md:flex-row gap-8">
              {/* Image Section */}
              <div className="w-full md:w-[40%] aspect-4/3 bg-white border border-[#F1F5F9] rounded-lg relative flex items-center justify-center p-4">
                <Image
                  src={displayProduct.image ?? ""}
                  alt={displayProduct.name}
                  fill
                  className="object-contain"
                />
              </div>

              {/* Info Section */}
              <div className="flex-1 space-y-4 md:space-y-5">
                <div className="space-y-2 md:space-y-3">
                  <div className="bg-[#FFF9E5] text-[#D4AF37] w-fit px-2.5 py-1 rounded-full text-[9px] md:text-[10px] font-bold border border-[#FBEBBB] uppercase tracking-widest">
                    {displayProduct.type || "Fine Jewelry"}
                  </div>
                  <h1 className="text-[24px] md:text-[30px] font-bold text-[#1A1A1A] leading-tight font-serif">
                    {displayProduct.name}
                  </h1>
                  <p className="text-[11px] md:text-[12px] text-[#94A3B8] font-bold tracking-tight uppercase">
                    Code: {displayProduct.code}
                  </p>
                </div>

                <p className="text-[#64748b] text-[15px] leading-relaxed">
                  {displayProduct.description}
                </p>

                {/* Key Highlight Flags - Advanced Gradients */}
                <div className="grid grid-cols-3 gap-3 md:gap-4 pt-2 md:pt-4">
                  <div className="bg-linear-to-b from-[#F0FDF4] to-[#DCFCE7] p-3 md:p-4 rounded-[12px] flex flex-col items-center justify-center gap-2 md:gap-3 border border-[#DCFCE7]/40 shadow-xs">
                    <ShieldCheck
                      size={24}
                      className="md:w-8 md:h-8 text-[#16A34A]"
                      strokeWidth={1.5}
                    />
                    <span className="text-[10px] md:text-[12px] font-bold text-[#16A34A] text-center">
                      Anti-Tarnish
                    </span>
                  </div>
                  <div className="bg-linear-to-b from-[#EFF6FF] to-[#DBEAFE] p-3 md:p-4 rounded-[12px] flex flex-col items-center justify-center gap-2 md:gap-3 border border-[#DBEAFE]/40 shadow-xs">
                    <Clock
                      size={24}
                      className="md:w-8 md:h-8 text-[#2563EB]"
                      strokeWidth={1.5}
                    />
                    <span className="text-[10px] md:text-[12px] font-bold text-[#2563EB] text-center">
                      Water Resistant
                    </span>
                  </div>
                  <div className="bg-linear-to-b from-[#FAF5FF] to-[#F3E8FF] p-3 md:p-4 rounded-[12px] flex flex-col items-center justify-center gap-2 md:gap-3 border border-[#F3E8FF]/40 shadow-xs">
                    <CheckCircle2
                      size={24}
                      className="md:w-8 md:h-8 text-[#9333EA]"
                      strokeWidth={1.5}
                    />
                    <span className="text-[10px] md:text-[12px] font-bold text-[#9333EA] text-center">
                      Hypoallergenic
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-[12px] p-5 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
              <h2 className="text-[18px] md:text-[20px] font-bold text-[#122434] mb-5 md:mb-6">
                Key Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {displayProduct?.features?.map((feature: string, i: number) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="text-[#16A34A] shrink-0 mt-0.5"
                    />
                    <span className="text-[14px] text-[#4A5871] font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specifications */}
            <div className="bg-white rounded-[12px] p-5 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
              <h2 className="text-[18px] md:text-[20px] font-bold text-[#1A1A1A] font-serif mb-5 md:mb-6">
                Specifications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 md:gap-y-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">Material</span>
                  <span className="text-[14px] font-bold text-[#1A1A1A]">
                    18K Gold Plated Stainless Steel
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">Stone</span>
                  <span className="text-[14px] font-bold text-[#1A1A1A]">
                    Premium Cubic Zirconia
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">
                    Coating
                  </span>
                  <span className="text-[14px] font-bold text-[#1A1A1A]">
                    Anti-Tarnish PVD Coating
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">Weight</span>
                  <span className="text-[14px] font-bold text-[#1A1A1A]">
                    Lightweight (approx. 5g)
                  </span>
                </div>
              </div>
            </div>

            {/* What's Included */}
            <div className="bg-white rounded-[12px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
              <h2 className="text-[20px] font-bold text-[#122434] mb-6">
                What&apos;s Included
              </h2>
              <ul className="space-y-4">
                {displayProduct?.includedItems?.map(
                  (item: string, i: number) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                      <span className="text-[14px] text-[#4A5871] font-medium">
                        {item}
                      </span>
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="bg-white rounded-[12px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
              <h2 className="text-[20px] font-bold text-[#122434] mb-6">
                Highlights
              </h2>
              <ul className="space-y-4 pt-2">
                {displayProduct?.highlights?.map((item: string, i: number) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#16A34A]" />
                    <span className="text-[13px] font-medium text-[#4A5871]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Care Instructions Process */}
            <div className="bg-white rounded-[12px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
              <h2 className="text-[20px] font-bold text-[#1A1A1A] font-serif mb-8">
                Care Instructions
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: "Keep It Dry",
                    desc: "Although water-resistant, it's best to avoid prolonged exposure to water to keep the shine intact.",
                  },
                  {
                    title: "Avoid Harsh Chemicals",
                    desc: "Keep your jewelry away from perfumes, lotions, and cleaning agents.",
                  },
                  {
                    title: "Store Carefully",
                    desc: "Store in the provided pouch or a soft-lined jewelry box when not in use.",
                  },
                  {
                    title: "Clean Gently",
                    desc: "Use a soft, lint-free cloth to gently wipe your jewelry and remove everyday dirt.",
                  },
                ].map((step, i) => (
                  <div key={i} className="flex gap-6 relative group">
                    {i !== 3 && (
                      <div className="absolute left-[15px] top-[30px] bottom-[-32px] w-[2px] bg-[#F1F5F9]" />
                    )}
                    <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#1A1A1A] to-[#333333] flex items-center justify-center text-[#D4AF37] text-[14px] font-bold shrink-0 relative z-10 transition-transform group-hover:scale-110 shadow-sm">
                      {i + 1}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-[#1A1A1A] text-[15px]">
                        {step.title}
                      </h4>
                      <p className="text-[13px] text-[#64748B] leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Sticky Sidebar */}
          <div className="w-full lg:w-[32%] top-6 lg:sticky">
            <div className="bg-white rounded-[16px] p-6 shadow-[0_4px_15px_rgba(0,0,0,0.04)] border border-[#F0F0F0] space-y-6">
              {/* Price */}
              <div className="space-y-4">
                <div className="flex items-end gap-3">
                  <span className="text-[28px] font-bold text-[#122434] leading-none">
                    ₹{displayProduct.price}
                  </span>
                  <span className="text-[14px] text-[#94A3B8] line-through decoration-[#ef4444]/40 pb-1">
                    ₹{displayProduct.originalPrice}
                  </span>
                </div>
                {displayProduct.discount && displayProduct.savings && (
                  <div className="bg-[#DCFCE7] text-[#16A34A] text-[11px] font-bold px-3 py-1.5 rounded-[6px] w-fit border border-[#BBF7D0]">
                    Save ₹{displayProduct.savings} ({displayProduct.discount})
                  </div>
                )}
              </div>

              <hr className="border-[#F1F5F9]" />

              {/* Options */}
              {/* <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-[#4A5871] uppercase tracking-widest">
                    Select City
                  </label>
                  <Select defaultValue="kolkata">
                    <SelectTrigger className="w-full h-[48px] bg-[#f8fafc] border-[#E2E8F0] font-medium">
                      <SelectValue placeholder="Select City" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="kolkata">Kolkata</SelectItem>
                      <SelectItem value="bhubaneswar">Bhubaneswar</SelectItem>
                      <SelectItem value="cuttack">Cuttack</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-[#4A5871] uppercase tracking-widest">
                    Select Your Car
                  </label>
                  <Select>
                    <SelectTrigger className="w-full h-[48px] bg-[#f8fafc] border-[#E2E8F0] font-medium">
                      <SelectValue placeholder="Choose car brand" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bmw">BMW</SelectItem>
                      <SelectItem value="audi">Audi</SelectItem>
                      <SelectItem value="mercedes">Mercedes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div> */}

              {/* Buttons */}
              <div className="space-y-3 pt-2">
                {apiProduct?.inCart ? (
                  <Button
                    onClick={() => router.push("/cart")}
                    className="w-full h-[54px] bg-[#D4AF37] hover:bg-[#b5952f] text-white rounded-[10px] font-bold text-[15px] flex items-center justify-center gap-3 shadow-lg transition-all active:scale-[0.98]"
                  >
                    <CheckCircle2 size={18} /> GO TO CART
                  </Button>
                ) : (
                  <Button
                    onClick={handleAddToCart}
                    disabled={isAddingToCart}
                    className="w-full h-[54px] bg-white border-2 border-[#1A1A1A] hover:bg-[#F9F9F9] text-[#1A1A1A] rounded-[10px] font-bold text-[15px] flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-70"
                  >
                    <ShoppingCart size={18} />{" "}
                    {isAddingToCart ? "Adding..." : "Add to Cart"}
                  </Button>
                )}
                <Button
                  disabled={isBooking || isAddingToCart}
                  onClick={handleBookNow}
                  className="w-full h-[54px] bg-[#1A1A1A] hover:bg-[#333333] text-white rounded-[10px] font-bold text-[15px] shadow-lg transition-all active:scale-[0.98] disabled:opacity-70"
                >
                  {isBooking ? "Processing..." : "Buy Now"}
                </Button>
              </div>

              {/* Sidebar Features */}
              {/* <ul className="space-y-4 pt-2">
                {displayProduct?.highlights?.map((item: string, i: number) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#16A34A]" />
                    <span className="text-[13px] font-medium text-[#4A5871]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul> */}

              {/* Info Box - Gradient Style */}
              <div className="bg-[#FFF9E5] border border-[#FBEBBB] p-4 rounded-xl flex items-start gap-3 shadow-xs">
                <Info size={18} className="text-[#D4AF37] shrink-0 mt-0.5" />
                <p className="text-[12px] text-[#8C7323] leading-relaxed font-semibold">
                  Each piece is delicately crafted. Please allow slight variations in detailing which make your jewelry unique.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-[#F1F5F9] p-4 z-50 flex items-center justify-between gap-4 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-[#94A3B8] uppercase">
            Price
          </span>
          <span className="text-[18px] font-bold text-[#122434]">
            ₹{displayProduct.price}
          </span>
        </div>
        <div className="flex-1 flex gap-2">
          {apiProduct?.inCart ? (
            <Button
              onClick={() => router.push("/cart")}
              className="w-[50px] shrink-0 h-[48px] bg-[#16A34A] text-white rounded-xl font-bold flex items-center justify-center shadow-md transition-all active:scale-95"
            >
              <CheckCircle2 size={18} />
            </Button>
          ) : (
            <Button
              onClick={handleAddToCart}
              disabled={isAddingToCart}
              className="w-[50px] shrink-0 h-[48px] bg-[#122434] text-white rounded-xl font-bold flex items-center justify-center shadow-md transition-all active:scale-95 disabled:opacity-70"
            >
              <ShoppingCart size={18} />
            </Button>
          )}
          <Button
            disabled={isBooking || isAddingToCart}
            onClick={handleBookNow}
            className="flex-1 h-[48px] bg-[#1A1A1A] text-white rounded-xl font-bold text-[14px] shadow-md transition-all active:scale-95 disabled:opacity-70"
          >
            {isBooking ? "Processing..." : "Buy Now"}
          </Button>
        </div>
      </div>
    </div>
  );
}
