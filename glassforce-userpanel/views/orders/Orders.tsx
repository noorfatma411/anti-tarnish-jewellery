"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  CreditCard,
  CheckCircle2,
  Package,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import OrderDetails from "./components/OrderDetails";
import { useGetMyBookingsQuery } from "@/service/api/jobApi";

export default function Orders() {
  const [viewingOrderId, setViewingOrderId] = useState<string | null>(
    null,
  );
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const {
    data: responseData,
    isLoading,
    isError,
  } = useGetMyBookingsQuery(undefined, {
    skip: !token,
  });

  if (viewingOrderId) {
    return <OrderDetails onBack={() => setViewingOrderId(null)} />;
  }

  const bookings = responseData?.data?.bookings || [];

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case "ACCEPTED":
      case "CONFIRMED":
        return "bg-[#1A1A1A] text-white"; // Charcoal
      case "COMPLETED":
        return "bg-[#D4AF37] text-white"; // Gold
      case "PENDING":
        return "bg-[#F5F5F5] text-[#1A1A1A] border border-[#E5E5E5]"; // Light gray
      case "FAILED":
      case "CANCELLED":
        return "bg-[#EF4444] text-white"; // Standard red for errors
      default:
        return "bg-[#94A3B8] text-white";
    }
  };

  const formatDate = (isoString?: string) => {
    if (!isoString) return "N/A";
    const d = new Date(isoString);
    return d.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const formatTime = (isoString?: string) => {
    if (!isoString) return "N/A";
    const d = new Date(isoString);
    return d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const formatAmount = (amount?: number) => {
    if (amount === undefined) return "N/A";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="w-full bg-[#FDFBF7] font-sans min-h-screen pb-20">
      {/* Sub-header / Breadcrumb bar */}
      <div className="bg-[#1A1A1A] w-full py-4 text-white font-serif">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-[12px] flex items-center gap-3 tracking-widest uppercase">
          <Link
            href="/"
            className="text-white/60 hover:text-[#D4AF37] transition-colors"
          >
            Home
          </Link>
          <ChevronRight size={12} className="text-white/40" />
          <span className="text-[#D4AF37]">My Orders</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 mb-10">
          <div className="space-y-1">
            <h1 className="text-[28px] md:text-[32px] font-serif text-[#1A1A1A] tracking-wide">
              My Orders
            </h1>
            <p className="text-[#666666] text-[13px] font-light">
              Track and manage your exclusive Lumina orders
            </p>
          </div>
          {!isLoading && !isError && (
            <div className="bg-white text-[#1A1A1A] px-4 py-1.5 rounded-none text-[10px] font-bold uppercase tracking-[0.2em] border border-[#E5E5E5]">
              {bookings.length} Total Orders
            </div>
          )}
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-8 h-8 text-[#133B6C] animate-spin" />
          </div>
        ) : isError ? (
          <div className="text-center py-20 text-red-500 font-medium">
            Failed to load bookings. Please try again later.
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20 text-[#64748B] font-medium">
            No bookings found.
          </div>
        ) : (
          <div className="space-y-6">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-white rounded-none overflow-hidden border border-[#E5E5E5] relative transition-all hover:border-[#D4AF37]"
              >
                <div className="p-6 md:p-8">
                  {/* Card Header - ID and Status on Top Left */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-[10px] font-bold text-[#A0A0A0] uppercase tracking-[0.2em]">
                      Order No. {booking.bookingId}
                    </span>
                    <span
                      className={`${getStatusColor(booking.status)} px-3 py-1 rounded-none text-[9px] font-bold uppercase tracking-widest`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="mb-6 relative">
                    <h2 className="text-[#1A1A1A] font-serif text-[22px] mb-1 tracking-wide pr-0 md:pr-40">
                      {booking.products?.[0]?.name || "N/A"}
                    </h2>
                    {booking.products?.[0]?.carModel && (
                      <p className="text-[#666666] text-[11px] font-bold tracking-widest uppercase mt-2">
                        Variant: {booking.products[0].carModel}
                      </p>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-[#F0F0F0] mb-6 md:mb-8"></div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 mb-8">
                    <div className="flex gap-3 md:gap-4 items-center group">
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-none bg-[#FDFBF7] flex items-center justify-center shrink-0 border border-[#E5E5E5] transition-all group-hover:border-[#D4AF37]">
                        <Package
                          size={18}
                          className="text-[#D4AF37]"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[9px] md:text-[10px] font-bold text-[#A0A0A0] uppercase tracking-widest">
                          Delivery Method
                        </p>
                        <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A]">
                          {booking.service?.type || "Standard Shipping"}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 md:gap-4 items-center group">
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-none bg-[#FDFBF7] flex items-center justify-center shrink-0 border border-[#E5E5E5] transition-all group-hover:border-[#D4AF37]">
                        <Calendar
                          size={18}
                          className="text-[#D4AF37]"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[9px] md:text-[10px] font-bold text-[#A0A0A0] uppercase tracking-widest">
                          Order Date
                        </p>
                        <div className="space-y-0">
                          <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A]">
                            {formatDate(booking.service?.scheduledDate || booking.createdAt)}
                          </p>
                          <p className="text-[11px] text-[#666666] font-medium">
                            {formatTime(booking.service?.scheduledDate || booking.createdAt)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 md:gap-4 items-center group">
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-none bg-[#FDFBF7] flex items-center justify-center shrink-0 border border-[#E5E5E5] transition-all group-hover:border-[#D4AF37]">
                        <CreditCard
                          size={18}
                          className="text-[#D4AF37]"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[9px] md:text-[10px] font-bold text-[#A0A0A0] uppercase tracking-widest">
                          Payment
                        </p>
                        <div className="space-y-0">
                          <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A] uppercase tracking-wider">
                            {booking.payment?.status || "Pending"}
                          </p>
                          <p className="text-[11px] text-[#666666] font-medium">
                            {formatAmount(booking.payment?.amount || 0)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 md:gap-4 items-center group">
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-none bg-[#FDFBF7] flex items-center justify-center shrink-0 border border-[#E5E5E5] transition-all group-hover:border-[#D4AF37]">
                        <CheckCircle2
                          size={18}
                          className="text-[#D4AF37]"
                          strokeWidth={1.5}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[9px] md:text-[10px] font-bold text-[#A0A0A0] uppercase tracking-widest">
                          Status
                        </p>
                        <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A] uppercase tracking-wider">
                          {booking.status}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Location Detail (if store selected) */}
                  {booking.workshop && (
                    <div className="mt-4 md:mt-6 bg-[#FDFBF7] border border-[#E5E5E5] rounded-none p-4 md:p-5">
                      <div className="flex gap-3 md:gap-4 items-center">
                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-none bg-white flex items-center justify-center shrink-0 mt-0.5 border border-[#E5E5E5]">
                          <MapPin
                            size={18}
                            className="text-[#D4AF37]"
                            strokeWidth={1.5}
                          />
                        </div>
                        <div className="space-y-1">
                          <p className="text-[9px] md:text-[10px] font-bold text-[#A0A0A0] uppercase tracking-widest">
                            Boutique Location
                          </p>
                          <h4 className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A]">
                            {booking.workshop.name}
                          </h4>
                          <p className="text-[11px] md:text-[12px] text-[#666666] font-medium leading-relaxed">
                            {booking.workshop.address || "No Address Provided"}
                          </p>
                        </div>
                        <div className="ml-auto">
                            <Button
                                variant="outline"
                                className="h-[34px] px-6 text-[10px] font-bold uppercase tracking-widest border-[#E5E5E5] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white rounded-none transition-all"
                                onClick={() => setViewingOrderId(booking.id)}
                            >
                                Details
                            </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
