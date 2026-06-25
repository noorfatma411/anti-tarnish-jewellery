"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import AvailableProducts from "./components/AvailableProducts";
import { ChevronRight } from "lucide-react";

export default function Product() {
  const router = useRouter();

  const handleViewDetails = (product: any) => {
    const params = new URLSearchParams();
    if (product.id) params.set("id", String(product.id));
    router.push(`/product-details?${params.toString()}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-neutral-bg">
      {/* Breadcrumb section */}
      <div className="bg-[#133B6C] w-full py-3 text-white font-sans">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 text-[12px] md:text-[14px] flex items-center gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <Link href="/" className="text-white/70 hover:text-white shrink-0">
            Home
          </Link>
          <ChevronRight size={12} className="text-white/40 shrink-0" />
          <span className="font-medium text-white shrink-0">Products</span>
        </div>
      </div>

      <main className="flex-1 w-full relative">
        <AvailableProducts onViewDetails={handleViewDetails} />
      </main>
    </div>
  );
}
