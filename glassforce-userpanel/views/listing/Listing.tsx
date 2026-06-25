"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { useGetCitiesQuery } from "@/service/api/cityApi";
import {
  useGetBrandsQuery,
  useGetBrandModelsQuery,
} from "@/service/api/brandApi";
import { useGetProductsQuery } from "@/service/api/productApi";
import { useAddToCartMutation, useGetCartQuery } from "@/service/api/cartApi";
import { toast } from "react-toastify";
import {
  ChevronDown,
  ChevronRight,
  Star,
  ShieldCheck,
  Clock,
  CheckCircle2,
  Info,
  ShoppingCart,
  ArrowRight,
  MapPin,
  Search,
  X,
  MessageCircle,
  Phone,
  Mail,
  Plus,
  Tag,
  Layers,
  LayoutGrid,
  Settings,
  Zap,
  Locate,
  ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FAQ from "../home/components/FAQ";

import AlcazarImg from "@/assests/images/Models/Image in Anchor.png";
import Product1Img from "@/assests/images/Products/BMW 5 Series Windshield.png";
import { products, secondaryProducts, faqItems } from "./data";
import { useUser } from "@/components/provider/UserProvider";

function ListingProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#F0F0F0] shadow-sm p-5 flex flex-col md:flex-row gap-6">
      {/* Product Image Container */}
      <div className="w-full md:w-[180px] aspect-4/3 bg-slate-100 rounded-xl border border-[#EDF2F7] relative flex items-center justify-center overflow-hidden shrink-0 animate-pulse"></div>

      {/* Product Details */}
      <div className="flex-1 space-y-3">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
          <div className="space-y-2 w-full">
            <div className="w-3/4 h-5 bg-slate-100 rounded animate-pulse"></div>
            <div className="flex items-center gap-4">
              <div className="w-24 h-4 bg-slate-100 rounded animate-pulse"></div>
              <div className="w-24 h-4 bg-slate-100 rounded animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-y-2 gap-x-6 pt-1">
          <div className="w-full h-3 bg-slate-100 rounded animate-pulse"></div>
          <div className="w-4/5 h-3 bg-slate-100 rounded animate-pulse"></div>
          <div className="w-11/12 h-3 bg-slate-100 rounded animate-pulse"></div>
          <div className="w-3/4 h-3 bg-slate-100 rounded animate-pulse"></div>
        </div>

        {/* Pricing & Actions Area */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-[#EDF2F7] mt-3 gap-4">
          <div className="flex items-end gap-2">
            <div className="w-24 h-6 bg-slate-100 rounded animate-pulse"></div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
            <div className="flex-1 sm:flex-none w-[100px] h-[42px] bg-slate-100 rounded-lg animate-pulse"></div>
            <div className="flex-1 sm:flex-none w-[120px] h-[42px] bg-slate-100 rounded-lg animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Listing() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const cityId = searchParams.get("city");
  const brandId = searchParams.get("brand");
  const modelId = searchParams.get("model");

  const { user, refreshUser } = useUser();

  const [cartItems, setCartItems] = useState<any[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Car Selection State (Exactly as in HeroSection)
  const [showSelectionOverlay, setShowSelectionOverlay] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedManufacturerTemp, setSelectedManufacturerTemp] =
    useState<string>("");
  const [modelSearchQuery, setModelSearchQuery] = useState("");

  const [addToCart] = useAddToCartMutation();

  // Fetch persisted cart from API so sidebar survives refresh
  const { data: cartResponse } = useGetCartQuery();
  const apiCartProductIds = (cartResponse?.data?.items || []).map(
    (item: any) => item.product?._id || item.product?.id,
  );

  // Merge: show API cart items + any locally added ones not yet in API response
  const allCartIds = new Set([
    ...apiCartProductIds,
    ...cartItems.map((i) => i.id),
  ]);

  // Call API Queries for matching URL parameters
  const { data: citiesResponse } = useGetCitiesQuery();
  const citiesData = citiesResponse?.data || [];

  const { data: brandsResponse } = useGetBrandsQuery();
  const brandsData = brandsResponse?.data || [];

  const activeBrandId = selectedManufacturerTemp || brandId || "";
  const { data: modelsResponse } = useGetBrandModelsQuery(activeBrandId, {
    skip: !activeBrandId,
  });
  const modelsData = modelsResponse?.data || [];

  // Fetch products based on active filters (city, brand, car model)
  const { data: productsResponse, isLoading: isProductsLoading, isFetching: isProductsFetching } = useGetProductsQuery({
    cityId: cityId || undefined,
    brandId: brandId || undefined,
    carModelId: modelId || undefined,
  });

  // Transform and normalize API products to match frontend expectations
  const apiProducts = (productsResponse?.data || []).map((prod: any) => ({
    ...prod,
    id: prod._id,
    price: prod.basePrice,
    originalPrice:
      prod.mrp ||
      prod.basePrice +
      (prod.discount ? (prod.basePrice * prod.discount) / 100 : 2000),
    discount: prod.discount ? `${prod.discount}% OFF` : "",
    warranty: prod.warranty || "1 Year Warranty",
    time: prod.serviceTime || "2-3 Hours",
    image:
      prod.thumbnail ||
      (prod.images && prod.images.length > 0 ? prod.images[0] : Product1Img),
    features:
      prod.features && prod.features.length > 0
        ? prod.features
        : [
          "AIS Certified Glass",
          "Perfect Fitment Guarantee",
          "Better UV/IR/Heats Protection",
          "OEM Quality Glass",
        ],
  }));

  // Selected city and models mapping

  const selectedCityObj = citiesData.find((c: any) => c._id === cityId);
  const cityName = selectedCityObj?.name || "Bhubaneswar";

  // Compute the selected car dynamically during render to avoid cascading state renders
  let selectedCar = { name: "", image: AlcazarImg as any };

  if (brandId && modelId) {
    // Try matching from backend API data first
    const brandObj = brandsData.find((b: any) => b._id === brandId);
    const modelObj = modelsData.find((m: any) => m._id === modelId);
    if (brandObj && modelObj) {
      selectedCar = {
        name: `${brandObj.name} ${modelObj.name}`,
        image: modelObj.image || AlcazarImg,
      };
    }
  }

  const filteredManufacturers = brandsData.filter((m: any) =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const filteredModels = modelsData.filter(
    (m: any) =>
      m.brandId === selectedManufacturerTemp &&
      m.name.toLowerCase().includes(modelSearchQuery.toLowerCase()),
  );

  const handleAddToCart = async (product: any) => {
    if (!user) {
      router.push(`/login?callbackUrl=${encodeURIComponent(pathname + '?' + searchParams.toString())}`);
      return;
    }
    try {
      await addToCart({ productId: product.id, quantity: 1 }).unwrap();
      toast.success("Item added to cart successfully!");
      refreshUser();
      setCartItems((prev) => {
        const exists = prev.find((item) => item.id === product.id);
        if (exists) return prev;
        return [...prev, product];
      });
    } catch (error: any) {
      console.error("Failed to add to cart:", error);
      toast.error(error?.data?.message || "Failed to add item to cart");
    }
  };

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-[#F4F7FC] font-sans pb-28 lg:pb-20">
      {/* Secondary Header / Breadcrumb Bar */}
      <div className="bg-[#133B6C] w-full py-3 text-white font-sans">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-[13px] md:text-[14px] flex items-center gap-2">
          <Link
            href="/"
            className="text-white/70 hover:text-white hover:underline transition-all"
          >
            Home
          </Link>
          {/* <ChevronRight size={12} className="text-white/40" />
                    <Link href="/products" className="text-white/70 hover:text-white hover:underline transition-all">Products</Link> */}
          <ChevronRight size={12} className="text-white/40" />
          <span className="font-medium">Windshields & Glasses</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-4 md:px-10 mt-6 md:mt-10">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Main Content Area */}
          <div className="flex-1 w-full lg:max-w-[72%] space-y-12">
            <div className="space-y-6">
              {isProductsLoading || isProductsFetching ? (
                <div className="space-y-6">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <ListingProductSkeleton key={idx} />
                  ))}
                </div>
              ) : apiProducts.length > 0 ? (
                <div className="space-y-6">
                  {apiProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onAddToCart={() => handleAddToCart(product)}
                      isInCart={product.inCart || allCartIds.has(product.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-12 border border-[#F0F0F0] shadow-sm flex flex-col items-center justify-center text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#F4F7FC] flex items-center justify-center text-[#133B6C]">
                    <Layers size={28} />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-[18px] font-bold text-[#122434]">
                      No Products Available
                    </h3>
                    <p className="text-[14px] text-[#64748B] max-w-[320px]">
                      We couldn&apos;t find any products matching your
                      selection. Please try changing the filters.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Customer Quotes */}
            <section className="pt-6">
              <h2 className="text-[18px] md:text-[22px] font-bold text-[#122434] mb-6 leading-tight">
                Customer Quotes On {selectedCar.name} Windshields & Lights
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Card 1 */}
                <div className="bg-linear-to-br from-[#1C417A] to-[#0A1833] rounded-[20px] p-6 text-white relative overflow-hidden flex flex-col justify-between shadow-xl">
                  <div className="hidden md:block absolute top-4 right-5 text-white/[0.07] pointer-events-none">
                    <svg
                      width="60"
                      height="60"
                      viewBox="0 0 512 512"
                      fill="currentColor"
                    >
                      <path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z" />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-5 bg-white/10 w-fit px-3 py-1.5 rounded-full text-[11px] md:text-[12px] font-bold border border-white/20 whitespace-nowrap">
                      <ShieldCheck size={14} className="text-[#F97316]" />{" "}
                      Transparent and Trustworthy
                    </div>
                    <p className="text-[14px] leading-[1.6] mb-5 opacity-90 text-[#E2E8F0] italic">
                      &quot;I was travelling from Bhubaneswar to Raipur when I
                      had a scratch on my Honda City. Luckily, Glass Force
                      seemed to have their service/shop. So after parking the
                      car, they sent an executive who inspected and quoted me
                      for the window replacement. So I said Go ahead. Great car
                      service. Totally recommended.&quot;
                    </p>
                    <div className="flex items-center gap-1.5 mb-6">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={15}
                          fill="#F97316"
                          className="text-[#F97316]"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 border-t border-white/10 pt-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center font-bold text-[16px]">
                          S
                        </div>
                        <div>
                          <div className="font-bold text-[15px]">
                            Sai Prakash
                          </div>
                          <div className="text-[13px] text-white/60">BPHC</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-white/60">
                        <CheckCircle2 size={14} />{" "}
                        <span className="text-[13px]">Verified</span>
                      </div>
                    </div>
                    <div className="text-[12px] text-white/50">
                      GlassForce - Dumkina, Bhubaneswar
                    </div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="bg-linear-to-br from-[#1C417A] to-[#0A1833] rounded-[20px] p-6 text-white relative overflow-hidden flex flex-col justify-between shadow-xl">
                  <div className="hidden md:block absolute top-4 right-5 text-white/[0.07] pointer-events-none">
                    <svg
                      width="60"
                      height="60"
                      viewBox="0 0 512 512"
                      fill="currentColor"
                    >
                      <path d="M464 256h-80v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8c-88.4 0-160 71.6-160 160v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48zm-288 0H96v-64c0-35.3 28.7-64 64-64h8c13.3 0 24-10.7 24-24V56c0-13.3-10.7-24-24-24h-8C71.6 32 0 103.6 0 192v240c0 26.5 21.5 48 48 48h128c26.5 0 48-21.5 48-48V304c0-26.5-21.5-48-48-48z" />
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-5 bg-white/10 w-fit px-3 py-1.5 rounded-full text-[11px] md:text-[12px] font-bold border border-white/20 whitespace-nowrap">
                      <ShieldCheck size={14} className="text-[#F97316]" />{" "}
                      Genuine and Reliable
                    </div>
                    <p className="text-[14px] leading-[1.6] mb-5 opacity-90 text-[#E2E8F0] italic">
                      &quot;I was travelling from Bhubaneswar to Raipur when I
                      had a scratch on my Honda City. Luckily, Glass Force
                      seemed to have their service/shop. So after parking the
                      car, they sent an executive who inspected and quoted me
                      for the window replacement. So I said Go ahead. Great car
                      service. Totally recommended.&quot;
                    </p>
                    <div className="flex items-center gap-1.5 mb-6">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={15}
                          fill="#F97316"
                          className="text-[#F97316]"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-4 border-t border-white/10 pt-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center font-bold text-[16px]">
                          P
                        </div>
                        <div>
                          <div className="font-bold text-[15px]">
                            Parth Arora
                          </div>
                          <div className="text-[13px] text-white/60">PHP</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-white/60">
                        <CheckCircle2 size={14} />{" "}
                        <span className="text-[13px]">Verified</span>
                      </div>
                    </div>
                    <div className="text-[12px] text-white/50">
                      GlassForce - Dumkina, Bhubaneswar
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Accordion FAQs Section - Matched Home Page Design */}
            <div className="pt-6">
              <h2 className="text-[18px] md:text-[22px] font-extrabold text-[#122434] mb-6 leading-tight">
                Frequently Asked Questions (FAQs)
              </h2>
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl shadow-[0_2px_15px_rgba(0,0,0,0.03)] border border-[#F0F0F0] overflow-hidden transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-neutral-bg/50 transition-colors"
                    >
                      <span
                        className={`text-[15px] font-medium transition-colors ${openIndex === index ? "text-[#133B6C]" : "text-[#122434]"}`}
                      >
                        {item.question}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-[#64748B] transition-transform duration-300 ${openIndex === index ? "rotate-180 text-[#133B6C]" : ""}`}
                      />
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      <div className="px-8 pb-6 text-[14px] text-[#64748B] leading-relaxed border-t border-[#F0F0F0]/50 pt-4">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Choose Us */}
            <section className="pt-6">
              <h2 className="text-[18px] md:text-[22px] font-bold text-[#122434] mb-6 leading-tight">
                Why Choose GlassForce
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-2xl border border-[#F0F0F0] shadow-sm flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#133B6C] flex items-center justify-center shrink-0">
                    <Layers size={22} className="text-white" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-[#122434] text-[14px]">
                      Windshield & Glass Replacement in {cityName}
                    </h4>
                    <p className="text-[12px] text-[#64748B] leading-relaxed">
                      Glass surfaces and windshields are known for their
                      durability but sometimes accident still occur. A cracked
                      windshield is a safety hazard, as broken glass particles
                      can cause injuries and impair visibility, especially at
                      night.
                    </p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#F0F0F0] shadow-sm flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#133B6C] flex items-center justify-center shrink-0">
                    <LayoutGrid size={22} className="text-white" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-[#122434] text-[14px]">
                      Inclusive replacement Services
                    </h4>
                    <p className="text-[12px] text-[#64748B] leading-relaxed mb-2">
                      Whether you need front windshield replacement or side
                      glass replacement for your car, we are the one stop shop
                      for all windshield and glass replacement services.
                    </p>
                    <ul className="text-[11px] text-[#16A34A] space-y-1 font-medium pl-1">
                      <li className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-[#16A34A]" />{" "}
                        Front Windshield Replacement
                      </li>
                      <li className="flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-[#16A34A]" />{" "}
                        Rear Windshield Replacement
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#F0F0F0] shadow-sm flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#133B6C] flex items-center justify-center shrink-0">
                    <Settings size={22} className="text-white" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-[#122434] text-[14px]">
                      State-of-the-Art Tools & Equipment
                    </h4>
                    <p className="text-[12px] text-[#64748B] leading-relaxed">
                      Comprehensive Installation is a complex task that requires
                      expertise as well as tools and equipment. At GlassForce,
                      we leverage the latest tools and equipment to deliver
                      precision work and assure a safe installation that aligns
                      with manufacturer specifications.
                    </p>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-[#F0F0F0] shadow-sm flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#133B6C] flex items-center justify-center shrink-0">
                    <ShieldCheck size={22} className="text-white" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-[#122434] text-[14px]">
                      Warranty on Detailing Services
                    </h4>
                    <p className="text-[12px] text-[#64748B] leading-relaxed">
                      Our commitment doesn&apos;t end at installation!
                      GlassForce guarantees the quality of workmanship with
                      industry-leading warranty coverage.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sticky Sidebar */}
          <div className="w-full lg:w-[28%] lg:sticky lg:top-6">
            <div className="relative bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] border border-[#F0F0F0] overflow-hidden min-h-[500px]">
              {/* Main Sidebar Content */}
              <div
                className={`transition-opacity duration-300 ${showSelectionOverlay ? "opacity-0 pointer-events-none" : "opacity-100"}`}
              >
                {/* Car Image Header */}
                <div className="bg-white p-6 pt-10 flex flex-col items-center border-b border-[#F0F0F0] relative">
                  <button
                    onClick={() => {
                      setShowSelectionOverlay(true);
                      setSelectedManufacturerTemp("");
                    }}
                    className="absolute right-4 top-4 bg-[#F4F7FC] hover:bg-[#E2E8F0] text-[#133B6C] border border-[#133B6C]/20 text-[11px] md:text-[12px] h-7 md:h-8 px-3 md:px-4 rounded-full font-bold shadow-sm transition-all active:scale-95 z-10"
                  >
                    Change
                  </button>
                  <h3 className="text-[20px] font-extrabold text-[#122434] tracking-tight">
                    {selectedCar.name}
                  </h3>
                </div>

                <div className="p-6">
                  {allCartIds.size === 0 ? (
                    <div className="py-10 flex flex-col items-center text-center">
                      <div className="w-40 h-40 rounded-full bg-[#F4F7FC] flex items-center justify-center mb-6 relative">
                        <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#133B6C]/10 animate-spin-slow" />
                        <div className="w-24 h-24 rounded-full bg-[#E8F1FF] flex items-center justify-center shadow-inner">
                          <ShoppingCart size={42} className="text-[#133B6C]" />
                        </div>
                      </div>
                      <p className="text-[15px] font-medium text-[#64748B] max-w-[200px] leading-relaxed">
                        Go ahead & book a service for your car.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {/* Service Selection */}
                      <div className="bg-[#F8FAFC] rounded-xl p-4 flex items-center justify-between border border-[#E2E8F0]">
                        <div className="flex flex-col">
                          <span className="text-[14px] font-bold text-[#122434]">
                            Basic Service
                          </span>
                          <span className="text-[11px] text-[#64748B]">
                            Extra charges may apply
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[14px] font-bold text-[#122434]">
                            ₹{" "}
                            {(
                              cartResponse?.data?.grandTotal || 0
                            ).toLocaleString()}
                          </span>
                          <div className="w-4 h-4 rounded-full border-2 border-[#133B6C] flex items-center justify-center">
                            <div className="w-2 h-2 rounded-full bg-[#133B6C]" />
                          </div>
                        </div>
                      </div>

                      {/* Order Summary */}
                      <div className="space-y-4 pt-4 border-t border-[#F0F0F0]">
                        <div className="flex justify-between items-center">
                          <span className="text-[13px] md:text-[15px] font-bold text-[#122434]">
                            Subtotal ({allCartIds.size} Items)
                          </span>
                          <span className="text-[13px] md:text-[15px] font-bold text-[#122434]">
                            ₹{" "}
                            {(
                              cartResponse?.data?.grandTotal || 0
                            ).toLocaleString()}
                          </span>
                        </div>

                        <Button
                          onClick={() => router.push("/cart")}
                          className="w-full h-[50px] md:h-[56px] bg-[#133B6C] hover:bg-[#1E5A96] text-white rounded-xl font-bold text-[14px] md:text-[16px] flex items-center justify-between px-6 shadow-lg shadow-blue-900/10 transition-all active:scale-[0.98]"
                        >
                          <span className="text-[14px] md:text-[16px]">
                            ₹{" "}
                            {(
                              (cartResponse?.data?.grandTotal || 0) + 1388
                            ).toLocaleString()}
                          </span>
                          <div className="flex items-center gap-2">
                            CHECKOUT
                          </div>
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Selection Overlay (Inline in the sidebar) */}
              <div
                className={`absolute inset-0 bg-white z-20 flex flex-col p-8 transition-transform duration-300 ${showSelectionOverlay ? "translate-y-0 opacity-100 pointer-events-auto" : "translate-y-full opacity-0 pointer-events-none"}`}
              >
                {!selectedManufacturerTemp ? (
                  <>
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-[20px] font-bold text-[#2A2839]">
                        Select Manufacturer
                      </h2>
                      <button
                        type="button"
                        onClick={() => setShowSelectionOverlay(false)}
                        className="text-gray-500 hover:text-gray-800 cursor-pointer"
                      >
                        <X size={24} />
                      </button>
                    </div>
                    <div className="mb-4 md:mb-6 px-1">
                      <div className="relative">
                        <Search className="absolute left-[14px] top-1/2 -translate-y-1/2 h-[16px] w-[16px] md:h-[18px] md:w-[18px] text-gray-400" />
                        <Input
                          placeholder="Search Brands"
                          className="pl-10 md:pl-11 h-[44px] md:h-[48px] bg-white border border-[#E0E5ED] rounded-lg text-[14px] md:text-[15px] focus-visible:ring-1 focus-visible:ring-[#1F6393] placeholder:text-gray-400"
                          onChange={(e) => setSearchQuery(e.target.value)}
                          value={searchQuery}
                        />
                      </div>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 mt-2">
                      <div className="space-y-1">
                        {filteredManufacturers.map((m: any) => (
                          <div
                            key={m._id}
                            onClick={() => {
                              setSelectedManufacturerTemp(m._id);
                              setModelSearchQuery("");
                            }}
                            className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 transition-colors group"
                          >
                            <span className="text-[15px] font-semibold text-[#2A2839] group-hover:text-[#133B6C]">
                              {m.name}
                            </span>
                            <ChevronDown className="h-4 w-4 text-gray-300 -rotate-90 group-hover:text-[#133B6C] transition-colors" />
                          </div>
                        ))}
                      </div>
                      {filteredManufacturers.length === 0 && (
                        <div className="text-center py-16 text-gray-400 font-medium bg-gray-50/30 rounded-lg">
                          No brands found
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-3 mb-6">
                      <button
                        type="button"
                        onClick={() => setSelectedManufacturerTemp("")}
                        className="text-gray-500 hover:text-gray-800 cursor-pointer"
                      >
                        <ArrowLeft size={24} />
                      </button>
                      <h2 className="text-[20px] font-bold text-[#2A2839]">
                        Select{" "}
                        {
                          brandsData.find(
                            (m: any) => m._id === selectedManufacturerTemp,
                          )?.name
                        }{" "}
                        Model
                      </h2>
                      <div className="flex-1" />
                      <button
                        type="button"
                        onClick={() => setShowSelectionOverlay(false)}
                        className="text-gray-500 hover:text-gray-800 cursor-pointer"
                      >
                        <X size={24} />
                      </button>
                    </div>
                    <div className="mb-4 md:mb-6 px-1">
                      <div className="relative">
                        <Search className="absolute left-[14px] top-1/2 -translate-y-1/2 h-[16px] w-[16px] md:h-[18px] md:w-[18px] text-gray-400" />
                        <Input
                          placeholder="Search Models"
                          className="pl-10 md:pl-11 h-[44px] md:h-[48px] bg-white border border-[#E0E5ED] rounded-lg text-[14px] md:text-[15px] focus-visible:ring-1 focus-visible:ring-[#1F6393] placeholder:text-gray-400"
                          onChange={(e) => setModelSearchQuery(e.target.value)}
                          value={modelSearchQuery}
                        />
                      </div>
                    </div>
                    <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 mt-2">
                      <div className="space-y-1">
                        {filteredModels.map((m: any) => (
                          <div
                            key={m._id}
                            onClick={() => {
                              const newParams = new URLSearchParams(
                                searchParams.toString(),
                              );
                              newParams.set("brand", selectedManufacturerTemp);
                              newParams.set("model", m._id);
                              router.push(
                                `${pathname}?${newParams.toString()}`,
                              );

                              setShowSelectionOverlay(false);
                              setTimeout(() => {
                                setSelectedManufacturerTemp("");
                                setSearchQuery("");
                                setModelSearchQuery("");
                              }, 300);
                            }}
                            className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 cursor-pointer border-b border-gray-100 transition-colors group"
                          >
                            <span className="text-[15px] font-semibold text-[#2A2839] group-hover:text-[#133B6C]">
                              {m.name}
                            </span>
                            <ChevronDown className="h-4 w-4 text-gray-300 -rotate-90 group-hover:text-[#133B6C] transition-colors" />
                          </div>
                        ))}
                      </div>
                      {filteredModels.length === 0 && (
                        <div className="text-center py-16 text-gray-400 font-medium bg-gray-50/30 rounded-lg">
                          No models found
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Help Desk Card */}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar - shows when cart has items */}
      {cartItems.length > 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#F1F5F9] px-4 py-3 z-50 flex items-center gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
          <Button
            onClick={() => router.push("/cart")}
            className="flex-1 h-[46px] bg-[#133B6C] hover:bg-[#1E5A96] text-white rounded-[10px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            Checkout
          </Button>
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
    <div className="bg-white rounded-2xl overflow-hidden border border-[#F0F0F0] shadow-sm hover:shadow-md transition-shadow relative">
      {product.popular && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-[#FF8C39] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
            Best Seller
          </span>
        </div>
      )}

      <div className="p-5 flex flex-col md:flex-row gap-6">
        {/* Product Image Container */}
        <div className="w-full md:w-[180px] aspect-4/3 bg-white rounded-xl border border-[#EDF2F7] relative flex items-center justify-center overflow-hidden shadow-xs shrink-0">
          <Image
            src={product.image || Product1Img}
            alt={product.name}
            fill
            className="object-contain p-2 group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 space-y-3">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h3 className="text-[16px] md:text-[17px] font-bold text-[#122434] transition-colors hover:text-[#133B6C] cursor-pointer">
                  {product.name}
                </h3>
                {isInCart && (
                  <div className="bg-[#F0FDF4] text-[#16A34A] text-[9px] font-bold px-2 py-0.5 rounded-md border border-[#BBF7D0] flex items-center gap-1 shrink-0">
                    <CheckCircle2 size={10} /> In Cart
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4 text-[11px] font-bold">
                <span className="flex items-center gap-1.5 text-[#16A34A]">
                  <CheckCircle2 size={13} /> {product.warranty}
                </span>
                <span className="flex items-center gap-1.5 text-[#64748B]">
                  <Clock size={13} /> {product.time}
                </span>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-y-1.5 gap-x-6 pt-1">
            {product.features.map((feature: string, idx: number) => (
              <div key={idx} className="flex items-baseline gap-2">
                <div className="w-1 h-1 rounded-full bg-[#16A34A] shrink-0 -translate-y-px" />
                <span className="text-[11px] text-[#4A5871] font-medium opacity-90 leading-tight">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* Pricing & Actions Area */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-4 border-t border-[#EDF2F7] mt-3 gap-4">
            <div className="flex items-end gap-2">
              <span className="text-[20px] font-bold text-[#122434]">
                ₹ {product.price.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="text-[13px] text-[#94A3B8] line-through mb-0.5">
                  ₹ {product.originalPrice.toLocaleString()}
                </span>
              )}
              {product.discount && (
                <span className="text-[11px] font-bold text-[#16A34A] mb-0.5">
                  {product.discount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
              <Button
                variant="outline"
                onClick={() => router.push(`/product-details?id=${product.id}`)}
                className="flex-1 sm:flex-none h-[42px] px-4 sm:pl-6 sm:pr-5 text-[11px] md:text-[12px] font-bold text-[#133B6C] border-[#133B6C] hover:bg-[#F4F7FC] rounded-lg uppercase tracking-wider transition-all flex items-center justify-center gap-1"
              >
                Details{" "}
                <ArrowRight
                  size={14}
                  strokeWidth={2.5}
                  className="hidden min-[400px]:block"
                />
              </Button>
              {isInCart ? (
                <Button
                  disabled
                  className="flex-1 sm:flex-none h-[42px] px-4 sm:px-6 text-[11px] md:text-[12px] font-bold bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0] rounded-lg flex items-center justify-center gap-2 opacity-100 cursor-default"
                >
                  <CheckCircle2 size={15} /> ADDED
                </Button>
              ) : (
                <Button
                  onClick={onAddToCart}
                  className="flex-1 sm:flex-none h-[42px] px-4 sm:px-6 text-[11px] md:text-[12px] font-bold bg-[#133B6C] hover:bg-[#1E5A96] text-white rounded-lg flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95 uppercase tracking-wider"
                >
                  <Plus size={15} className="hidden min-[400px]:block" /> ADD TO
                  CART
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
