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
      // router.push("/cart");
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

  // Merge passed product or URL product with defaults so UI remains consistent
  const displayProduct = {
    name: apiProduct?.name || "",
    type: apiProduct?.category?.name || "",
    code: apiProduct?.sku || "",
    price: rawBasePrice ? rawBasePrice.toLocaleString() : "",
    originalPrice: rawOriginalPrice ? rawOriginalPrice.toLocaleString() : "",
    savings: savings > 0 ? savings.toLocaleString() : "",
    discount: apiProduct?.discount ? `${apiProduct.discount}% off` : "",
    description: apiProduct?.description || "",
    image: apiProduct?.images?.[0] || apiProduct?.thumbnail || null,
    models:
      apiProduct?.compatibleModels
        ?.map((cm: any) => cm?.model?.name)
        .join(", ") || "",
    features: apiProduct?.features,
    certifications: apiProduct?.certifications,
    warranty: apiProduct?.warranty,
    serviceTime: apiProduct?.serviceTime,
    sensors: apiProduct?.sensors,
    includedItems: apiProduct?.includedItems,
    highlights: apiProduct?.highlights,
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
                  <div className="bg-[#E7F4FD] text-[#133B6C] w-fit px-2.5 py-1 rounded-full text-[9px] md:text-[10px] font-bold border border-[#D1E9FA]/50 uppercase tracking-widest">
                    {displayProduct.type || "Windshield Glass"}
                  </div>
                  <h1 className="text-[24px] md:text-[30px] font-bold text-[#122434] leading-tight font-sans">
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
                      {displayProduct.warranty}
                    </span>
                  </div>
                  <div className="bg-linear-to-b from-[#EFF6FF] to-[#DBEAFE] p-3 md:p-4 rounded-[12px] flex flex-col items-center justify-center gap-2 md:gap-3 border border-[#DBEAFE]/40 shadow-xs">
                    <Clock
                      size={24}
                      className="md:w-8 md:h-8 text-[#2563EB]"
                      strokeWidth={1.5}
                    />
                    <span className="text-[10px] md:text-[12px] font-bold text-[#2563EB] text-center">
                      {displayProduct.serviceTime}
                    </span>
                  </div>
                  <div className="bg-linear-to-b from-[#FAF5FF] to-[#F3E8FF] p-3 md:p-4 rounded-[12px] flex flex-col items-center justify-center gap-2 md:gap-3 border border-[#F3E8FF]/40 shadow-xs">
                    <CheckCircle2
                      size={24}
                      className="md:w-8 md:h-8 text-[#9333EA]"
                      strokeWidth={1.5}
                    />
                    <span className="text-[10px] md:text-[12px] font-bold text-[#9333EA] text-center">
                      OEM Quality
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
              <h2 className="text-[18px] md:text-[20px] font-bold text-[#122434] mb-5 md:mb-6">
                Specifications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 md:gap-y-6">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">Glass Type</span>
                  <span className="text-[14px] font-bold text-[#122434]">
                    Laminated Safety Glass
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">Thickness</span>
                  <span className="text-[14px] font-bold text-[#122434]">
                    5-8mm (vehicle specific)
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">
                    Certification
                  </span>
                  <span className="text-[14px] font-bold text-[#122434]">
                    {displayProduct.certifications}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">Warranty</span>
                  <span className="text-[14px] font-bold text-[#122434]">
                    {displayProduct.warranty}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">
                    Service Time
                  </span>
                  <span className="text-[14px] font-bold text-[#122434]">
                    {displayProduct.serviceTime}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-[#F0F0F0] pb-3 gap-1 sm:gap-4">
                  <span className="text-[14px] text-[#64748B]">
                    Sensor Support
                  </span>
                  <span className="text-[14px] font-bold text-[#122434]">
                    {displayProduct.sensors}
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

            {/* Installation Process */}
            <div className="bg-white rounded-[12px] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
              <h2 className="text-[20px] font-bold text-[#122434] mb-8">
                Installation Process
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: "Vehicle Inspection",
                    desc: "Thorough inspection of existing windshield and damage assessment.",
                  },
                  {
                    title: "Glass Preparation",
                    desc: "OEM glass prepared and sensor/camera compatibility verified.",
                  },
                  {
                    title: "Old Glass Removal",
                    desc: "Careful removal of damaged windshield without harming the vehicle.",
                  },
                  {
                    title: "Installation",
                    desc: "Professional installation with premium adhesive and proper alignment.",
                  },
                  {
                    title: "Sensor Calibration",
                    desc: "Rain sensor, camera, and ADAS system calibration and testing.",
                  },
                  {
                    title: "Quality Check",
                    desc: "Final inspection, leak test, and quality assurance before handover.",
                  },
                ].map((step, i) => (
                  <div key={i} className="flex gap-6 relative group">
                    {i !== 5 && (
                      <div className="absolute left-[15px] top-[30px] bottom-[-32px] w-[2px] bg-[#F1F5F9]" />
                    )}
                    <div className="w-8 h-8 rounded-full bg-linear-to-br from-[#133B6C] to-[#1E5A96] flex items-center justify-center text-white text-[14px] font-bold shrink-0 relative z-10 transition-transform group-hover:scale-110 shadow-sm">
                      {i + 1}
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-[#122434] text-[15px]">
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
                    className="w-full h-[54px] bg-linear-to-r from-[#16A34A] to-[#15803d] hover:opacity-90 text-white rounded-[10px] font-bold text-[15px] flex items-center justify-center gap-3 shadow-lg transition-all active:scale-[0.98]"
                  >
                    <CheckCircle2 size={18} /> GO TO CART
                  </Button>
                ) : (
                  <Button
                    onClick={handleAddToCart}
                    disabled={isAddingToCart}
                    className="w-full h-[54px] bg-linear-to-r from-[#122434] to-[#1E3A5F] hover:opacity-90 text-white rounded-[10px] font-bold text-[15px] flex items-center justify-center gap-3 shadow-lg transition-all active:scale-[0.98] disabled:opacity-70"
                  >
                    <ShoppingCart size={18} />{" "}
                    {isAddingToCart ? "Adding..." : "Add to Cart"}
                  </Button>
                )}
                <Button
                  disabled={isBooking || isAddingToCart}
                  onClick={handleBookNow}
                  className="w-full h-[54px] bg-linear-to-r from-[#FF8035] to-[#FF6B1A] hover:opacity-95 text-white rounded-[10px] font-bold text-[15px] shadow-lg shadow-orange-100 transition-all active:scale-[0.98] disabled:opacity-70"
                >
                  {isBooking ? "Booking..." : "Book Now"}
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
              <div className="bg-linear-to-br from-[#EFF6FF] to-[#DBEAFE] border border-[#BFDBFE]/50 p-4 rounded-xl flex items-start gap-3 shadow-xs">
                <Info size={18} className="text-[#2563EB] shrink-0 mt-0.5" />
                <p className="text-[12px] text-[#1E40AF] leading-relaxed font-semibold">
                  Final price may vary based on your vehicle model and variant.
                  Get exact pricing after car selection.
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
            className="flex-1 h-[48px] bg-linear-to-r from-[#FF8035] to-[#FF6B1A] text-white rounded-xl font-bold text-[14px] shadow-md shadow-orange-100 transition-all active:scale-95 disabled:opacity-70"
          >
            {isBooking ? "Booking..." : "Book Now"}
          </Button>
        </div>
      </div>
    </div>
  );
}
