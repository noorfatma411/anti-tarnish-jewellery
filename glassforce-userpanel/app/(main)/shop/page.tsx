import { Suspense } from "react";
import Shop from "@/views/shop/Shop";

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#FDF2F6] flex items-center justify-center text-[#1A1A1A] font-serif">Loading...</div>}>
            <Shop />
        </Suspense>
    );
}
