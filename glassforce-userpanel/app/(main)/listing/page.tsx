import { Suspense } from "react";
import Listing from "@/views/listing/Listing";

export default function ListingPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#F4F7FC] flex items-center justify-center text-[#133B6C] font-semibold">Loading windshield listings...</div>}>
            <Listing />
        </Suspense>
    );
}
