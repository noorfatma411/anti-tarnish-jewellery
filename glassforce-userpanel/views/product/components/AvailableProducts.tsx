"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowRight,
  Search,
  X,
  Layers,
  Square,
  RectangleHorizontal,
  Maximize,
  Loader2,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

import { products } from "../data/products";
import { useGetGlassTypesQuery } from "@/service/api/glassTypeApi";
import { useGetBrandsQuery } from "@/service/api/brandApi";
import { useGetProductsQuery } from "@/service/api/productApi";
import ProductSkeleton from "./ProductSkeleton";

// Number of products to show per "page" load
const ITEMS_PER_PAGE = 6;

interface AvailableProductsProps {
  onViewDetails: (product: any) => void;
}

const getGlassTypeIcon = (slug: string) => {
  switch (slug) {
    case "laminated-glass":
      return <Layers size={14} className="mr-2" />;
    case "tempered-glass":
      return <Square size={14} className="mr-2" />;
    case "tinted-glass":
      return <Maximize size={14} className="mr-2" />;
    case "acoustic-glass":
      return <Layers size={14} className="mr-2" />;
    case "solar-control-glass":
      return <RectangleHorizontal size={14} className="mr-2" />;
    default:
      return null;
  }
};

export default function AvailableProducts({
  onViewDetails,
}: AvailableProductsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const selectedGlassTypeId = searchParams.get("type") || "all";
  const selectedBrandId = searchParams.get("brand") || "all";
  const [searchTerm, setSearchTerm] = useState("");

  // Infinite scroll state
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const { data: glassTypesResponse } = useGetGlassTypesQuery();
  const apiGlassTypes = glassTypesResponse?.data || [];

  const { data: brandsResponse } = useGetBrandsQuery();
  const apiBrands = brandsResponse?.data || [];

  const {
    data: productsResponse,
    isLoading: isProductsLoading,
    isFetching: isProductsFetching,
  } = useGetProductsQuery({
    brandId: selectedBrandId !== "all" ? selectedBrandId : undefined,
    glassTypeId:
      selectedGlassTypeId !== "all" ? selectedGlassTypeId : undefined,
  });
  const apiProductsList = productsResponse?.data || [];

  const glassTypeList = [
    { _id: "all", name: "All Types", slug: "all" },
    ...apiGlassTypes,
  ];

  // Map dynamic API products exactly to frontend product JSON expectations
  const mappedProducts = apiProductsList.map((prod: any) => {
    const glassTypeObj = apiGlassTypes.find(
      (g: any) => g._id === prod.glassTypeId,
    );
    const typeLabel = glassTypeObj
      ? glassTypeObj.name
      : prod.category?.name || "Glass";

    const modelsString =
      prod.compatibleModels && prod.compatibleModels.length > 0
        ? prod.compatibleModels
            .map((cm: any) => cm.model?.name)
            .filter(Boolean)
            .join(", ")
        : prod.models || "Universal";

    return {
      id: prod._id,
      name: prod.name,
      type: typeLabel,
      code: prod.sku || prod.code || "GF-GEN-001",
      models: modelsString,
      price: prod.basePrice ? prod.basePrice.toLocaleString() : "0",
      image:
        prod.thumbnail ||
        (prod.images && prod.images.length > 0
          ? prod.images[0]
          : products[0]?.image || ""),
      originalPrice: prod.mrp ? prod.mrp.toLocaleString() : undefined,
      discount: prod.discount ? `${prod.discount}% OFF` : undefined,
      description: prod.description || prod.shortDescription || "",
      originalProduct: prod,
    };
  });

  const filteredProducts = mappedProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.models.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.code.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearch;
  });

  // Slice of products currently visible
  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  // Reset visible count whenever filters / search change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVisibleCount(ITEMS_PER_PAGE);
  }, [selectedGlassTypeId, selectedBrandId, searchTerm]);

  // Load next batch (simulate slight delay for UX smoothness)
  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    // setTimeout mimics a natural loading feel; remove if your API handles pagination
    setTimeout(() => {
      setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
      setIsLoadingMore(false);
    }, 400);
  }, [isLoadingMore, hasMore]);

  // Set up / tear down IntersectionObserver on the sentinel element
  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      {
        root: null, // viewport
        rootMargin: "100px", // trigger 100px before sentinel enters view
        threshold: 0,
      },
    );

    if (sentinelRef.current) {
      observerRef.current.observe(sentinelRef.current);
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [loadMore]);

  return (
    <section className="w-full bg-[#f9fafb] py-12 font-sans">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
          <h1 className="text-[22px] md:text-[26px] font-extrabold text-[#122434] font-sans tracking-tight">
            Available Products
          </h1>
          <div className="bg-[#E7F4FD] text-[#133B6C] px-3 py-1.5 rounded-full text-[11px] font-bold border border-[#D1E9FA]">
            {filteredProducts.length} Products Found
          </div>
        </div>

        {/* Filters Strip */}
        <div className="bg-white px-5 py-4 rounded-[12px] shadow-[0_2px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0] flex flex-col gap-3 mb-8 w-full">
          {/* Top row: Search + Brand */}
          <div className="flex items-center gap-3">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]"
                size={16}
              />
              <Input
                placeholder="Find product or car model..."
                className="pl-10 h-[40px] bg-[#f8fafc] border-[#f1f5f9] text-[13px] font-medium rounded-[10px] focus-visible:ring-1 focus-visible:ring-[#133B6C] w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#EF4444]"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Brand Select */}
            <div className="flex items-center gap-2.5 shrink-0">
              <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest whitespace-nowrap">
                Brand
              </label>
              <Select
                value={selectedBrandId}
                onValueChange={(val) => {
                  const params = new URLSearchParams(searchParams.toString());
                  if (val === "all") {
                    params.delete("brand");
                  } else {
                    params.set("brand", val);
                  }
                  router.push(`${pathname}?${params.toString()}`);
                }}
              >
                <SelectTrigger className="w-[130px] bg-[#f8fafc] border-[#f1f5f9] hover:border-[#E2E8F0] h-[40px] text-[11.5px] text-[#122434] transition-colors font-bold rounded-[10px]">
                  <SelectValue placeholder="All Brands" />
                </SelectTrigger>
                <SelectContent className="font-sans">
                  <SelectItem value="all">All Brands</SelectItem>
                  {apiBrands.map((brand) => (
                    <SelectItem key={brand._id} value={brand._id}>
                      {brand.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Bottom row: Glass Type Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest whitespace-nowrap mr-1">
              Glass Type
            </label>
            {glassTypeList.map((type) => {
              const isActive =
                selectedGlassTypeId === type._id ||
                (type._id === "all" && selectedGlassTypeId === "all");
              return (
                <button
                  key={type._id}
                  onClick={() => {
                    const params = new URLSearchParams(searchParams.toString());
                    if (type._id === "all") {
                      params.delete("type");
                    } else {
                      params.set("type", type._id);
                    }
                    router.push(`${pathname}?${params.toString()}`);
                  }}
                  className={`flex items-center px-4 h-[34px] rounded-[8px] text-[11px] font-bold transition-all ${
                    isActive
                      ? "bg-[#133B6C] text-white shadow-sm"
                      : "bg-[#f8fafc] text-[#64748B] hover:bg-[#EFF6FF] hover:text-[#133B6C] border border-[#f1f5f9]"
                  }`}
                >
                  {getGlassTypeIcon(type.slug)}
                  {type.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isProductsLoading || isProductsFetching ? (
            Array.from({ length: ITEMS_PER_PAGE }).map((_, idx) => (
              <ProductSkeleton key={idx} />
            ))
          ) : (
            visibleProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-[12px] p-4 shadow-[0_2px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0] flex flex-col hover:shadow-md transition-all duration-300 group"
              >
                {/* Image Box */}
                <div className="w-full h-[180px] bg-white rounded-lg mb-4 relative flex items-center justify-center p-4">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain p-2"
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1">
                  <div className="bg-[#E7F4FD] text-[#133B6C] w-fit px-2 py-0.5 rounded-full text-[9.5px] font-bold mb-2 uppercase tracking-wide">
                    {product.type}
                  </div>

                  <h3 className="text-[#122434] font-extrabold text-[17px] mb-1 line-clamp-1 group-hover:text-[#133B6C] transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-[#94A3B8] text-[11px] font-bold tracking-tight mb-1 uppercase">
                    Code: {product.code}
                  </p>

                  <p className="text-[#64748b] text-[12px] mb-4">
                    <span className="font-bold text-[#122434]/80">Models:</span>{" "}
                    {product.models}
                  </p>

                  <div className="w-full h-px bg-[#F1F5F9] mb-4"></div>

                  <div className="flex items-end justify-between mt-auto pt-2">
                    <div className="flex flex-col">
                      <span className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-wider mb-0.5">
                        Base Price
                      </span>
                      <span className="text-[#122434] font-extrabold text-[19px] tracking-tight leading-none">
                        ₹{product.price}
                      </span>
                    </div>
                    <Button
                      onClick={() => onViewDetails(product)}
                      className="bg-[#133B6C] hover:bg-[#1f3a5f] text-white px-5 h-[38px] rounded-[8px] text-[12px] font-bold flex items-center gap-2 transition-all active:scale-95 shadow-sm"
                    >
                      Details <ArrowRight size={14} strokeWidth={2.5} />
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Sentinel element — IntersectionObserver watches this */}
        <div ref={sentinelRef} className="w-full h-4" aria-hidden="true" />

        {/* Loading spinner */}
        {isLoadingMore && (
          <div className="flex justify-center items-center gap-2 py-8">
            <Loader2 size={20} className="animate-spin text-[#133B6C]" />
            <span className="text-[13px] font-semibold text-[#64748B]">
              Loading more products…
            </span>
          </div>
        )}

        {/* End-of-list message */}
        {!hasMore && filteredProducts.length > 0 && (
          <p className="text-center text-[12px] text-[#94A3B8] font-semibold py-8">
            You&apos;ve seen all {filteredProducts.length} products
          </p>
        )}

        {/* Empty state */}
        {!isProductsLoading && !isProductsFetching && filteredProducts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Search size={36} className="text-[#CBD5E1] mb-3" />
            <p className="text-[15px] font-bold text-[#122434]">
              No products found
            </p>
            <p className="text-[12px] text-[#94A3B8] mt-1">
              Try adjusting your filters or search term
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
