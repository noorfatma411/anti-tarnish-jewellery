"use client";

import ProductDetails from "@/views/product-details/ProductDetails";
import { useRouter } from "next/navigation";
import { Suspense } from "react";

export default function ProductDetailsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#f9fafb]">
      {/* Breadcrumb Header matching existing style */}
      <div className="bg-[#133B6C] w-full py-3 text-white font-sans">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-[13px] md:text-[14px] flex items-center gap-2">
          <span
            className="text-white/70 hover:text-white hover:underline transition-all cursor-pointer"
            onClick={() => router.push("/products")}
          >
            Products
          </span>
          <span className="text-white/40 opacity-50">&gt;</span>
          <span className="font-medium text-white">Product Details</span>
        </div>
      </div>

      <main>
        <Suspense fallback={<div className="flex justify-center items-center py-20 text-gray-500">Loading Product...</div>}>
          <ProductDetails onBack={() => router.push("/listing")} />
        </Suspense>
      </main>
    </div>
  );
}
