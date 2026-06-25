"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  CreditCard,
  CheckCircle2,
  Wrench,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import WorkshopDetails from "./components/WorkshopDetails";
import { useGetMyBookingsQuery } from "@/service/api/jobApi";

export default function Booking() {
  const [viewingWorkshopId, setViewingWorkshopId] = useState<string | null>(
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

  if (viewingWorkshopId) {
    return <WorkshopDetails onBack={() => setViewingWorkshopId(null)} />;
  }

  const bookings = responseData?.data?.bookings || [];

  const getStatusColor = (status: string) => {
    switch (status?.toUpperCase()) {
      case "ACCEPTED":
      case "CONFIRMED":
        return "bg-[#133B6C]";
      case "COMPLETED":
        return "bg-[#16A34A]";
      case "PENDING":
        return "bg-[#F59E0B]";
      case "FAILED":
      case "CANCELLED":
        return "bg-[#EF4444]";
      default:
        return "bg-[#94A3B8]";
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
    <div className="w-full bg-[#f9fafb] font-sans min-h-screen pb-20">
      {/* Sub-header / Breadcrumb bar */}
      <div className="bg-[#133B6C] w-full py-3 text-white font-sans">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-[13px] md:text-[14px] flex items-center gap-2">
          <Link
            href="/"
            className="text-white/70 hover:text-white hover:underline transition-all"
          >
            Home
          </Link>
          <ChevronRight size={12} className="text-white/40" />
          <span className="font-medium">My Bookings</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 mb-8">
          <div className="space-y-0.5">
            <h1 className="text-[22px] md:text-[26px] font-extrabold text-[#122434] font-sans tracking-tight">
              My Bookings
            </h1>
            <p className="text-[#64748B] text-[14px] font-medium opacity-80">
              Track and manage your glass replacement bookings
            </p>
          </div>
          {!isLoading && !isError && (
            <div className="bg-[#E7F4FD] text-[#133B6C] px-3 py-1 rounded-full text-[11px] font-bold border border-[#D1E9FA]">
              {bookings.length} Total Bookings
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
                className="bg-white rounded-[16px] overflow-hidden shadow-[0_2px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0] relative transition-all hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)]"
              >
                <div className="p-5 md:p-8">
                  {/* Card Header - ID and Status on Top Left */}
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-tight">
                      {booking.bookingId}
                    </span>
                    <span
                      className={`${getStatusColor(booking.status)} text-white px-2.5 py-0.5 rounded-[12px] text-[9.5px] font-medium uppercase tracking-wide`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <div className="mb-6 relative">
                    <h2 className="text-[#122434] font-extrabold text-[18px] mb-1 tracking-tight pr-0 md:pr-40">
                      {booking.products?.[0]?.name || "N/A"}
                    </h2>
                    <p className="text-[#94A3B8] text-[12px] font-bold tracking-tight uppercase">
                      Model: {booking.products?.[0]?.carModel || "N/A"}
                    </p>

                    {/* Action Button - Relocated for mobile to prevent overlap */}
                    {/* <div className="mt-4 md:mt-0 md:absolute md:top-0 md:right-0">
                      <Button
                        variant="outline"
                        className="h-[34px] md:h-[38px] w-full md:w-auto px-4 md:px-6 text-[12px] md:text-[13px] font-bold border-[#E2E8F0] text-[#133B6C] hover:bg-[#F8FBFF] hover:border-[#133B6C] transition-all rounded-[8px] active:border-[#133B6C]"
                        onClick={() => setViewingWorkshopId(booking.id)}
                      >
                        View Service Provider
                      </Button>
                    </div> */}
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-[#F1F5F9] mb-6 md:mb-8"></div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 mb-8">
                    <div className="flex gap-3 md:gap-4 items-center group">
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#F0F7FF] flex items-center justify-center shrink-0 border border-[#E1EFFE] transition-all">
                        <Wrench
                          size={18}
                          className="text-[#133B6C]"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[10px] md:text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide opacity-80">
                          Service Type
                        </p>
                        <p className="text-[14px] md:text-[15px] font-extrabold text-[#122434]">
                          {booking.service?.type || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3 md:gap-4 items-center group">
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#F0F7FF] flex items-center justify-center shrink-0 border border-[#E1EFFE] transition-all">
                        <Calendar
                          size={18}
                          className="text-[#133B6C]"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[10px] md:text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide opacity-80">
                          Schedule
                        </p>
                        <div className="space-y-0">
                          <p className="text-[14px] md:text-[15px] font-extrabold text-[#122434]">
                            {formatDate(booking.service?.scheduledDate)}
                          </p>
                          <p className="text-[11px] md:text-[12px] text-[#94A3B8] font-semibold">
                            {formatTime(booking.service?.scheduledDate)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 md:gap-4 items-center group">
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#F0F7FF] flex items-center justify-center shrink-0 border border-[#E1EFFE] transition-all">
                        <CreditCard
                          size={18}
                          className="text-[#133B6C]"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[10px] md:text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide opacity-80">
                          Payment
                        </p>
                        <div className="space-y-0">
                          <p className="text-[14px] md:text-[15px] font-extrabold text-[#122434] font-sans">
                            {booking.payment?.status}
                          </p>
                          <p className="text-[11px] md:text-[12px] text-[#94A3B8] font-semibold">
                            {booking.payment?.advance
                              ? `${formatAmount(booking.payment.advance)}/ `
                              : ""}
                            {formatAmount(booking.payment?.amount)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3 md:gap-4 items-center group">
                      <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-[#F0F7FF] flex items-center justify-center shrink-0 border border-[#E1EFFE] transition-all">
                        <CheckCircle2
                          size={18}
                          className="text-[#133B6C]"
                          strokeWidth={2}
                        />
                      </div>
                      <div className="space-y-0.5">
                        <p className="text-[10px] md:text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide opacity-80">
                          Status
                        </p>
                        <p className="text-[14px] md:text-[15px] font-extrabold text-[#122434]">
                          {booking.status}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Location Detail (if service provider selected) */}
                  {booking.workshop && (
                    <div className="mt-4 md:mt-6 bg-[#F8FBFF] border border-[#EBF3FF] rounded-[12px] p-4 md:p-5 shadow-sm">
                      <div className="flex gap-3 md:gap-4">
                        <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-[#EBF3FF] flex items-center justify-center shrink-0 mt-0.5 border border-[#D9E9FF]">
                          <MapPin
                            size={18}
                            className="text-[#133B6C]"
                            strokeWidth={2}
                          />
                        </div>
                        <div className="space-y-1">
                          <h4 className="text-[15px] md:text-[16px] font-extrabold text-[#122434]">
                            {booking.workshop.name}
                          </h4>
                          <p className="text-[12px] md:text-[13px] text-[#64748B] leading-relaxed font-semibold">
                            {booking.workshop.address || "No Address Provided"}
                          </p>
                          {booking.workshop.phone && (
                            <p className="text-[12px] md:text-[13px] text-[#64748B] font-bold">
                              Contact: {booking.workshop.phone}
                            </p>
                          )}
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
