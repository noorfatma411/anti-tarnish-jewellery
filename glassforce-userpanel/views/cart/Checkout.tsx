"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useCheckoutMutation, useGetCartQuery } from "@/service/api/cartApi";
import { useUser } from "@/components/provider/UserProvider";
import { useCreatePaymentOrderMutation } from "@/service/api/paymentApi";
import {
  Info,
  Check,
  ShieldCheck,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePayU } from "@/hooks/usePayU";

export default function Checkout() {
  const router = useRouter();
  const { user } = useUser();
  const [address, setAddress] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [pinCode, setPinCode] = useState<string>("");

  const { submitPayUForm } = usePayU();

  const [checkout, { isLoading }] = useCheckoutMutation();
  const [createPaymentOrder, { isLoading: isPaymentLoading }] =
    useCreatePaymentOrderMutation();

  const { data: cartResponse, isLoading: isCartLoading } = useGetCartQuery();
  const cartData = cartResponse?.data;
  const subTotal = cartData?.grandTotal || 0;
  const gst = subTotal * 0.03; // Jewelry GST is typically 3%
  const grandTotal = subTotal + gst;
  const advanceAmount = Math.round(grandTotal); // Full payment for luxury items

  const handleCheckout = async () => {
    try {
      if (!address || !city || !pinCode) {
        toast.error("Please complete your delivery address details");
        return;
      }

      // Default values to satisfy backend constraints for the old API
      // Removed locationId, jobType, scheduledDate, scheduledTime from payload as requested

      const response = await checkout({
        advanceAmount: advanceAmount,
      }).unwrap();

      if (response.status === "success" && response.data?.job?._id) {
        const paymentResponse = await createPaymentOrder({
          jobId: response.data.job._id,
          paymentType: "ADVANCE",
          gateway: "payu",
        }).unwrap();

        if (paymentResponse.status === "success" && paymentResponse.data) {
          const payuData = paymentResponse.data;
          submitPayUForm({
            env:
              (process.env.NEXT_PUBLIC_PAYMENT_ENV as "test" | "prod") ||
              "test",
            key: process.env.NEXT_PUBLIC_PAYU_KEY || payuData.key || "",
            txnid: payuData.txnid,
            amount: payuData.amount,
            productinfo: payuData.productinfo,
            firstname: payuData.firstname,
            email: payuData.email,
            phone: payuData.phone,
            surl: payuData.surl,
            furl: payuData.furl,
            udf1: payuData.udf1,
            udf2: payuData.udf2,
            hash: payuData.hash,
          });
        } else {
          toast.error("Failed to create payment order");
        }
      }
    } catch (error: any) {
      const errorMessage = error?.data?.message || "Failed to process checkout";
      toast.error(errorMessage, { toastId: errorMessage });
      console.log("Checkout error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans pb-28 lg:pb-20">
      {/* Luxury Stepper Header */}
      <div className="bg-white border-b border-[#E5E5E5] py-6 w-full shadow-sm">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-center relative">
          <div className="flex justify-center items-center w-full max-w-xl text-[12px] md:text-[14px]">
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-3">
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-none bg-[#1A1A1A] text-white flex items-center justify-center font-bold text-[10px] md:text-xs">
                <Check size={16} />
              </div>
              <span className="font-serif font-medium text-[#666666] text-[10px] md:text-sm uppercase tracking-widest md:normal-case">
                Bag
              </span>
            </div>
            <div className="grow border-t border-[#1A1A1A] mx-2 md:mx-6 mt-[-15px] md:mt-0"></div>
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-3">
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-none bg-[#1A1A1A] text-white flex items-center justify-center font-bold text-[10px] md:text-xs">
                2
              </div>
              <span className="font-serif font-bold text-[#1A1A1A] text-[10px] md:text-sm uppercase tracking-widest md:normal-case">
                Checkout
              </span>
            </div>
            <div className="grow border-t border-[#E5E5E5] mx-2 md:mx-6 mt-[-15px] md:mt-0"></div>
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-3 opacity-40">
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-none bg-[#F5F5F5] text-[#666666] flex items-center justify-center font-bold text-[10px] md:text-xs border border-[#E5E5E5]">
                3
              </div>
              <span className="font-serif font-medium text-[#666666] text-[10px] md:text-sm uppercase tracking-widest md:normal-case">
                Done
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pt-10">
        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Left Column - Forms */}
          <div className="flex-1 w-full lg:max-w-[60%] space-y-8">
            
            {/* Contact Information */}
            <div className="bg-white p-8 border border-[#E5E5E5]">
              <h2 className="text-xl font-serif text-[#1A1A1A] mb-6 pb-4 border-b border-[#E5E5E5]">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-[#666666] uppercase tracking-widest">
                    Full Name *
                  </Label>
                  <Input
                    className="bg-white border-[#E5E5E5] h-12 rounded-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
                    placeholder="Enter your full name"
                    defaultValue={user?.name || ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-[#666666] uppercase tracking-widest">
                    Phone Number *
                  </Label>
                  <Input
                    className="bg-white border-[#E5E5E5] h-12 rounded-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
                    placeholder="Enter phone number"
                    defaultValue={
                      user?.phone || user?.phoneNumber || user?.mobile || ""
                    }
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-xs font-semibold text-[#666666] uppercase tracking-widest">
                    Email Address *
                  </Label>
                  <Input
                    className="bg-white border-[#E5E5E5] h-12 rounded-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
                    placeholder="Enter email address"
                    defaultValue={user?.email || ""}
                  />
                </div>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="bg-white p-8 border border-[#E5E5E5]">
              <h2 className="text-xl font-serif text-[#1A1A1A] mb-6 pb-4 border-b border-[#E5E5E5]">
                Delivery Address
              </h2>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-xs font-semibold text-[#666666] uppercase tracking-widest">
                    Street Address *
                  </Label>
                  <Input
                    className="bg-white border-[#E5E5E5] h-12 rounded-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
                    placeholder="Enter your full address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-[#666666] uppercase tracking-widest">
                      City *
                    </Label>
                    <Input
                      className="bg-white border-[#E5E5E5] h-12 rounded-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
                      placeholder="Enter city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-semibold text-[#666666] uppercase tracking-widest">
                      PIN Code *
                    </Label>
                    <Input
                      className="bg-white border-[#E5E5E5] h-12 rounded-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
                      placeholder="Enter PIN code"
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary Sticky */}
          <div className="w-full lg:w-[40%] top-6 lg:sticky">
            <div className="bg-white p-8 border border-[#E5E5E5] space-y-8">
              <h2 className="text-xl font-serif text-[#1A1A1A] pb-4 border-b border-[#E5E5E5]">
                Order Summary
              </h2>

              <div className="space-y-6">
                {isCartLoading ? (
                  <div className="text-[14px] text-[#666666] font-serif">
                    Loading your bag...
                  </div>
                ) : (
                  cartData?.items?.map((item: any, index: number) => (
                    <div key={index} className="flex justify-between">
                      <div className="flex flex-col max-w-[70%]">
                        <span className="text-sm font-serif text-[#1A1A1A]">
                          {item.product?.name || "Product"}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] mt-1">
                          Qty: {item.quantity}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-[#1A1A1A]">
                        ₹
                        {(
                          (item.product?.sellingPrice || item.product?.mrp || item.product?.basePrice || 0) * item.quantity
                        ).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))
                )}
                {(!cartData?.items || cartData.items.length === 0) &&
                  !isCartLoading && (
                    <div className="text-[14px] text-[#666666] font-serif">
                      Your bag is empty.
                    </div>
                  )}
              </div>

              <div className="space-y-4 pt-6 border-t border-[#E5E5E5]">
                <div className="flex justify-between items-center text-[13px]">
                  <span className="font-semibold tracking-wider uppercase text-[#666666]">Subtotal</span>
                  <span className="font-bold text-[#1A1A1A]">
                    ₹{subTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[13px]">
                  <span className="font-semibold tracking-wider uppercase text-[#666666]">Shipping</span>
                  <span className="font-bold text-[#D4AF37]">
                    Complimentary
                  </span>
                </div>
                <div className="flex justify-between items-center text-[13px]">
                  <span className="font-semibold tracking-wider uppercase text-[#666666]">GST (3%)</span>
                  <span className="font-bold text-[#1A1A1A]">
                    ₹
                    {gst.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                
                <div className="flex justify-between items-center text-lg pt-4">
                  <span className="font-serif font-bold text-[#1A1A1A]">Total Amount</span>
                  <span className="font-bold text-[#1A1A1A]">
                    ₹
                    {grandTotal.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>

              <div className="pt-2 space-y-6">
                <Button
                  onClick={handleCheckout}
                  disabled={
                    isLoading ||
                    isPaymentLoading ||
                    isCartLoading ||
                    !cartData ||
                    advanceAmount === 0
                  }
                  className="w-full h-14 bg-[#1A1A1A] hover:bg-[#D4AF37] text-white rounded-none font-bold text-xs uppercase tracking-widest transition-all border-none"
                >
                  {isLoading || isPaymentLoading
                    ? "Processing..."
                    : `Pay ₹${advanceAmount.toLocaleString("en-IN")}`}
                </Button>

                <div className="flex flex-col gap-4">
                  {[
                    "Complimentary Secure Shipping",
                    "Certificate of Authenticity Included",
                    "Lifetime Exchange Policy",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <ShieldCheck size={16} className="text-[#D4AF37] shrink-0" />
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#666666]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E5E5E5] px-6 py-4 z-50 flex items-center gap-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col shrink-0">
          <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">
            Total
          </span>
          <span className="text-base font-bold text-[#1A1A1A] leading-tight truncate">
            ₹{advanceAmount.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <Button
            onClick={handleCheckout}
            disabled={
              isLoading ||
              isPaymentLoading ||
              isCartLoading ||
              !cartData ||
              advanceAmount === 0
            }
            className="w-full h-12 bg-[#1A1A1A] hover:bg-[#D4AF37] text-white rounded-none font-bold text-xs uppercase tracking-widest transition-all active:scale-95 disabled:bg-[#9CA3AF] disabled:cursor-not-allowed"
          >
            {isLoading || isPaymentLoading
              ? "Processing..."
              : `Pay Now`}
          </Button>
        </div>
      </div>
    </div>
  );
}
