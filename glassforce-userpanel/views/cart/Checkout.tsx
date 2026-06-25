"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { useCheckoutMutation, useGetCartQuery } from "@/service/api/cartApi";
import { useUser } from "@/components/provider/UserProvider";
import { useGetLocationsQuery } from "@/service/api/locationApi";
import { useCreatePaymentOrderMutation } from "@/service/api/paymentApi";
import {
  Info,
  Check,
  ShieldCheck,
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  CreditCard,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { usePayU } from "@/hooks/usePayU";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Checkout() {
  const router = useRouter();
  const { user } = useUser();
  const [jobType, setJobType] = useState<string>("workshop");
  const [paymentMethod, setPaymentMethod] = useState<string>("upi");
  const [selectedLocationId, setSelectedLocationId] = useState<string>("");
  const [scheduledDate, setScheduledDate] = useState<string>("");
  const [scheduledTime, setScheduledTime] = useState<string>("");

  const { submitPayUForm } = usePayU();

  const [checkout, { isLoading }] = useCheckoutMutation();
  const [createPaymentOrder, { isLoading: isPaymentLoading }] =
    useCreatePaymentOrderMutation();
  const { data: locationsData } = useGetLocationsQuery();

  const { data: cartResponse, isLoading: isCartLoading } = useGetCartQuery();
  const cartData = cartResponse?.data;
  const subTotal = cartData?.grandTotal || 0;
  const gst = subTotal * 0.18;
  const grandTotal = subTotal + gst;
  const advanceAmount = Math.round(grandTotal * 0.2);
  const balanceAmount = grandTotal - advanceAmount;

  const handleCheckout = async () => {
    try {
      // Determine job type enum expected by backend
      const backendJobType =
        jobType === "workshop" ? "WORKSHOP_REPAIR" : "HOME_REPAIR";

      // Need a valid locationId, use the selected one if workshop, else use first available or a fallback valid ObjectId
      const locationId =
        jobType === "workshop" && selectedLocationId ? selectedLocationId : "";

      if (!scheduledDate || !scheduledTime) {
        toast.error("Please select a scheduled date and time");
        return;
      }

      const response = await checkout({
        locationId,
        jobType: backendJobType as any,
        advanceAmount: advanceAmount,
        scheduledDate,
        scheduledTime,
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

  const handlePayUCheckout = () => {
    submitPayUForm({
      env: (process.env.NEXT_PUBLIC_PAYMENT_ENV as "test" | "prod") || "test",
      key: process.env.NEXT_PUBLIC_PAYU_KEY || "",
      txnid: "txn_123456", // Generate or fetch this from your backend
      amount: advanceAmount,
      productinfo: "Glass Replacement Service",
      firstname: "John",
      email: "john@example.com",
      phone: "9999999999",
      surl: `${typeof window !== "undefined" ? window.location.origin : ""}/payment/success`,
      furl: `${typeof window !== "undefined" ? window.location.origin : ""}/payment/failed`,
      hash: "generated_hash_from_backend", // VERY IMPORTANT: The hash must be generated on your backend, not frontend!
    });
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans pb-28 lg:pb-20">
      {/* Stepper Header */}
      <div className="bg-white border-b border-[#F0F0F0] py-6 w-full">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-center relative">
          <div className="flex justify-center items-center w-full max-w-2xl text-[12px] md:text-[14px]">
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-2">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#16A34A] text-white flex items-center justify-center font-bold text-[10px] md:text-xs">
                <CheckCircle2 size={14} />
              </div>
              <span className="font-medium text-[#64748B] text-[10px] md:text-sm uppercase tracking-wider md:normal-case">
                Cart
              </span>
            </div>
            <div className="grow border-t border-[#16A34A] mx-2 md:mx-4 mt-[-15px] md:mt-0"></div>
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-2">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-[10px] md:text-xs">
                2
              </div>
              <span className="font-semibold text-[#122434] text-[10px] md:text-sm uppercase tracking-wider md:normal-case">
                Checkout
              </span>
            </div>
            <div className="grow border-t border-[#E0E5ED] mx-2 md:mx-4 mt-[-15px] md:mt-0"></div>
            <div className="flex flex-col md:flex-row items-center gap-1.5 md:gap-2 opacity-60 md:opacity-100">
              <div className="w-6 h-6 md:w-7 md:h-7 rounded-full bg-[#E0E5ED] text-[#64748B] flex items-center justify-center font-bold text-[10px] md:text-xs">
                3
              </div>
              <span className="font-medium text-[#64748B] text-[10px] md:text-sm uppercase tracking-wider md:normal-case">
                Done
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Column - Forms */}
          <div className="flex-1 w-full lg:max-w-[65%] space-y-6">
            {/* Login Required Banner */}
            {/* <div className="bg-linear-to-r from-[#1E3A8A] via-[#2563EB] to-[#3B82F6] rounded-[16px] p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 md:gap-6 shadow-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                  <User className="text-white w-5 h-5 md:w-6 md:h-6" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="text-white font-bold text-[16px] md:text-[18px]">
                    Login Required
                  </h3>
                  <p className="text-white/80 text-[12px] md:text-[13px] leading-tight">
                    Sync your booking with your mobile number
                  </p>
                </div>
              </div>
              <Button
                onClick={() => router.push("/login?callbackUrl=/cart/checkout")}
                className="w-full sm:w-auto bg-white text-[#2563EB] hover:bg-white/90 font-bold px-8 h-[44px] rounded-[10px]"
              >
                Login / Sign Up
              </Button>
            </div> */}

            {/* Contact Information */}
            <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0]">
              <h2 className="text-[16px] md:text-[18px] font-bold text-[#122434] mb-6">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[13px] text-[#64748B]">
                    Full Name *
                  </Label>
                  <Input
                    className="bg-[#F8FAFC] border-[#E2E8F0] h-[48px]"
                    placeholder="Enter your full name"
                    defaultValue={user?.name || ""}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[13px] text-[#64748B]">
                    Phone Number *
                  </Label>
                  <Input
                    className="bg-[#F8FAFC] border-[#E2E8F0] h-[48px]"
                    placeholder="Enter phone number"
                    defaultValue={
                      user?.phone || user?.phoneNumber || user?.mobile || ""
                    }
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label className="text-[13px] text-[#64748B]">
                    Email Address *
                  </Label>
                  <Input
                    className="bg-[#F8FAFC] border-[#E2E8F0] h-[48px]"
                    placeholder="Enter email address"
                    defaultValue={user?.email || ""}
                  />
                </div>
              </div>
            </div>

            {/* Service Type */}
            <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0]">
              <h2 className="text-[16px] md:text-[18px] font-bold text-[#122434] mb-6">
                Service Type
              </h2>
              <RadioGroup
                value={jobType}
                onValueChange={setJobType}
                className="grid grid-cols-1 gap-4"
              >
                <div
                  className={`flex items-start gap-4 p-5 border-2 ${jobType === "home" ? "border-[#2563EB] bg-[#EFF6FF]" : "border-[#E2E8F0]"} rounded-[12px] relative transition-all opacity-50 pointer-events-none`}
                >
                  <RadioGroupItem
                    value="home"
                    id="home"
                    className="mt-1"
                    disabled
                  />
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <Label
                        htmlFor="home"
                        className="font-bold text-[#122434] text-[15px]"
                      >
                        Home Service
                      </Label>
                      <span className="text-[#F59E0B] font-bold text-[13px] bg-[#FEF3C7] px-2 py-0.5 rounded-full">
                        Coming Soon
                      </span>
                    </div>
                    <p className="text-[13px] text-[#64748B] leading-relaxed">
                      Our technician will come to your location with all
                      equipment and OEM glass.
                    </p>
                  </div>
                </div>
                <div
                  className={`flex items-start gap-4 p-5 border-2 ${jobType === "workshop" ? "border-[#2563EB] bg-[#EFF6FF]" : "border-[#E2E8F0]"} hover:border-[#2563EB] rounded-[12px] transition-all`}
                >
                  <RadioGroupItem
                    value="workshop"
                    id="workshop"
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <Label
                      htmlFor="workshop"
                      className="font-bold text-[#122434] text-[15px] mb-2 block"
                    >
                      Service Provider Service
                    </Label>
                    <p className="text-[13px] text-[#64748B] leading-relaxed">
                      Visit our fully equipped service center for premium
                      installation experience.
                    </p>
                  </div>
                </div>
              </RadioGroup>

              <div className="mt-8 space-y-6">
                {jobType === "home" ? (
                  <>
                    <div className="space-y-2">
                      <Label className="text-[13px] text-[#64748B]">
                        Home Address *
                      </Label>
                      <Input
                        className="bg-[#F8FAFC] border-[#E2E8F0] h-[48px]"
                        placeholder="Enter your full address"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label className="text-[13px] text-[#64748B]">
                          City *
                        </Label>
                        <Input
                          className="bg-[#F8FAFC] border-[#E2E8F0] h-[48px]"
                          defaultValue="Kolkata"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[13px] text-[#64748B]">
                          PIN Code *
                        </Label>
                        <div className="flex gap-2">
                          <Input
                            className="bg-[#F8FAFC] border-[#E2E8F0] h-[48px] flex-1"
                            placeholder="Enter PIN code"
                          />
                          <Button className="h-[48px] bg-[#122434] hover:bg-[#1A334A] text-white px-6">
                            Check Availability
                          </Button>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-2">
                    <Label className="text-[13px] text-[#64748B]">
                      Service Center Address *
                    </Label>
                    <Select
                      value={selectedLocationId}
                      onValueChange={setSelectedLocationId}
                    >
                      <SelectTrigger className="bg-[#F8FAFC] border-[#E2E8F0] h-[48px] w-full">
                        <SelectValue placeholder="Select a service center..." />
                      </SelectTrigger>
                      <SelectContent>
                        {locationsData?.data?.map((loc: any) => (
                          <SelectItem key={loc._id} value={loc._id}>
                            {loc.name}{loc.address ? ` - ${loc.address}` : ""}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </div>

            {/* Schedule Service */}
            <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0]">
              <h2 className="text-[16px] md:text-[18px] font-bold text-[#122434] mb-6">
                Schedule Service
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="text-[13px] text-[#64748B]">
                    Select Date *
                  </Label>
                  <div className="relative">
                    <Input
                      className="bg-[#F8FAFC] border-[#E2E8F0] h-[48px] pl-10"
                      placeholder="Choose date"
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                    />
                    <Calendar
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                      size={18}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-[13px] text-[#64748B]">
                    Select Time Slot *
                  </Label>
                  <div className="relative">
                    <Input
                      className="bg-[#F8FAFC] border-[#E2E8F0] h-[48px] pl-10"
                      placeholder="Choose time"
                      type="time"
                      value={scheduledTime}
                      onChange={(e) => setScheduledTime(e.target.value)}
                    />
                    <Clock
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
                      size={18}
                    />
                  </div>
                </div>
              </div>
              <div className="mt-4 p-4 bg-[#EFF6FF] text-[#1E40AF] rounded-[8px] flex gap-3">
                <Info size={18} className="shrink-0 mt-0.5" />
                <p className="text-[12px]">
                  Service duration is approximately 2-4 hours. Please ensure
                  your vehicle is available during this time.
                </p>
              </div>
            </div>

            {/* Payment Method */}
            {/* <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0]">
                            <h2 className="text-[16px] md:text-[18px] font-bold text-[#122434] mb-6">Payment Method</h2>
                            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4 md:space-y-5">
                                <div className={`flex items-center gap-4 p-5 md:p-6 border-2 ${paymentMethod === 'upi' ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0]'} rounded-[12px] hover:border-[#2563EB] transition-all cursor-pointer relative group`}>
                                    <RadioGroupItem value="upi" id="upi" className="shrink-0" />
                                    <div className="flex-1 pr-10">
                                        <Label htmlFor="upi" className="font-bold text-[#122434] text-[15px] block cursor-pointer">UPI Payment</Label>
                                        <p className="text-[12px] text-[#64748B] mt-1 leading-tight">PhonePe, Google Pay, Paytm</p>
                                    </div>
                                    <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-40 group-hover:opacity-100 transition-opacity">
                                        <div className="w-8 h-8 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center font-black text-[10px] text-gray-400">UPI</div>
                                    </div>
                                </div>
                                <div className={`flex items-center gap-4 p-5 md:p-6 border-2 ${paymentMethod === 'card' ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0]'} rounded-[12px] hover:border-[#2563EB] transition-all cursor-pointer relative group`}>
                                    <RadioGroupItem value="card" id="card" className="shrink-0" />
                                    <div className="flex-1 pr-10">
                                        <Label htmlFor="card" className="font-bold text-[#122434] text-[15px] block cursor-pointer">Credit / Debit Card</Label>
                                        <p className="text-[12px] text-[#64748B] mt-1 leading-tight">Visa, MasterCard, Rupay</p>
                                    </div>
                                    <CreditCard className="absolute right-5 top-1/2 -translate-y-1/2 text-[#64748B] opacity-40 group-hover:opacity-100 transition-opacity" size={24} />
                                </div>
                                <div className={`flex items-center gap-4 p-5 md:p-6 border-2 ${paymentMethod === 'netbanking' ? 'border-[#2563EB] bg-[#EFF6FF]' : 'border-[#E2E8F0]'} rounded-[12px] hover:border-[#2563EB] transition-all cursor-pointer relative group`}>
                                    <RadioGroupItem value="netbanking" id="netbanking" className="shrink-0" />
                                    <div className="flex-1 pr-10">
                                        <Label htmlFor="netbanking" className="font-bold text-[#122434] text-[15px] block cursor-pointer">Net Banking</Label>
                                        <p className="text-[12px] text-[#64748B] mt-1 leading-tight">All major banks supported</p>
                                    </div>
                                    <Building2 className="absolute right-5 top-1/2 -translate-y-1/2 text-[#64748B] opacity-40 group-hover:opacity-100 transition-opacity" size={24} />
                                </div>
                            </RadioGroup>

                            <div className="mt-8 p-5 bg-[#FEFCE8] border border-[#FEF08A] rounded-[12px] flex gap-3 text-left">
                                <Info size={18} className="text-[#CA8A04] shrink-0 mt-0.5" />
                                <p className="text-[12px] text-[#854D0E] leading-relaxed">
                                    <span className="font-bold">Advance Payment Required:</span> 20% advance payment (₹{advanceAmount.toLocaleString('en-IN')}) is required to confirm booking. Remaining balance of ₹{balanceAmount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} to be paid after service completion.
                                </p>
                            </div>

                            <div className="mt-8 flex items-center gap-3">
                                <input type="checkbox" id="terms" className="w-5 h-5 accent-[#2563EB] rounded cursor-pointer" />
                                <Label htmlFor="terms" className="text-[13px] text-[#64748B] cursor-pointer">
                                    I agree to the Terms & Conditions. (I understand that 20% advance payment is mandatory and non-refundable except in case of cancellation by Glass Force).
                                </Label>
                            </div>
                        </div> */}
          </div>

          {/* Right Column - Order Summary Sticky */}
          <div className="w-full lg:w-[32%] top-6 lg:sticky">
            <div className="bg-white rounded-[16px] p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0] space-y-6">
              <h2 className="text-[16px] md:text-[18px] font-bold text-[#122434]">
                Order Summary
              </h2>

              <div className="space-y-4">
                {isCartLoading ? (
                  <div className="text-[14px] text-[#64748B]">
                    Loading cart details...
                  </div>
                ) : (
                  cartData?.items?.map((item: any, index: number) => (
                    <div key={index} className="flex flex-col">
                      <span className="text-[14px] font-bold text-[#122434]">
                        {item.product?.name || "Product"}
                      </span>
                      <span className="text-[12px] text-[#64748B]">
                        {item.product?.compatibleModels?.[0]?.model?.name ||
                          "Any Vehicle"}
                      </span>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-[16px] font-bold text-[#122434]">
                          ₹
                          {(
                            item.product?.sellingPrice ||
                            item.product?.mrp ||
                            0
                          ).toLocaleString("en-IN")}
                        </span>
                        <span className="text-[14px] text-[#64748B]">
                          Qty: {item.quantity}
                        </span>
                      </div>
                    </div>
                  ))
                )}
                {(!cartData?.items || cartData.items.length === 0) &&
                  !isCartLoading && (
                    <div className="text-[14px] text-[#64748B]">
                      Your cart is empty.
                    </div>
                  )}
              </div>

              <div className="space-y-4 pt-4 border-t border-[#F1F5F9]">
                <div className="flex justify-between items-center text-[13px]">
                  <span className="text-[#64748B]">Subtotal</span>
                  <span className="font-bold text-[#122434]">
                    ₹{subTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[13px]">
                  <span className="text-[#64748B]">Service Charge</span>
                  <span className="font-bold text-[#16A34A]">
                    {jobType === "home" ? "Free" : "-"}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[13px]">
                  <span className="text-[#64748B]">GST (18%)</span>
                  <span className="font-bold text-[#122434]">
                    ₹
                    {gst.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[15px] pt-2">
                  <span className="font-bold text-[#122434]">Total Amount</span>
                  <span className="font-bold text-[#122434]">
                    ₹
                    {grandTotal.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="bg-linear-to-r from-[#1E3A8A] to-[#2563EB] text-white p-4 md:p-5 rounded-[12px] flex justify-between items-center shadow-md">
                  <div className="flex flex-col">
                    <span className="text-[10px] md:text-[11px] opacity-80 uppercase tracking-wider font-bold">
                      Pay Now (20% Advance)
                    </span>
                    <span className="text-[18px] md:text-[20px] font-bold">
                      ₹{advanceAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <div className="w-full block">
                  <Button
                    onClick={handleCheckout}
                    disabled={
                      isLoading ||
                      isPaymentLoading ||
                      isCartLoading ||
                      !cartData ||
                      advanceAmount === 0
                    }
                    className="w-full h-[52px] bg-[#133B6C] hover:bg-[#1A457D] text-white rounded-[12px] font-bold text-[14px] md:text-[15px] shadow-lg transition-all active:scale-[0.98] border-none"
                  >
                    {isLoading || isPaymentLoading
                      ? "Processing..."
                      : `Confirm & Pay ₹${advanceAmount.toLocaleString("en-IN")}`}
                  </Button>
                </div>

                <div className="flex items-center justify-center gap-2 text-[#16A34A] text-[12px] font-bold pt-2">
                  <ShieldCheck size={16} />
                  <span>Secure Payment Gateway</span>
                </div>
              </div>

              <div className="pt-6 space-y-4 border-t border-[#F1F5F9]">
                {[
                  "6-month installation warranty",
                  "OEM quality glass guaranteed",
                  "Expert certified technicians",
                  "Free home service up to 10 km",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-[#EFF6FF] text-[#2563EB] rounded-full flex items-center justify-center">
                      <Check size={12} strokeWidth={3} />
                    </div>
                    <span className="text-[12px] font-medium text-[#64748B]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#F1F5F9] px-4 py-3 z-50 flex items-center gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
        <div className="flex flex-col shrink-0 w-[90px]">
          <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-wide">
            Pay Now
          </span>
          <span className="text-[15px] font-bold text-[#122434] leading-tight truncate">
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
            className="w-full h-[46px] bg-[#133B6C] hover:bg-[#1A457D] text-white rounded-[10px] font-bold text-[13px] shadow-sm transition-all active:scale-95"
          >
            {isLoading || isPaymentLoading
              ? "Processing..."
              : `Confirm & Pay ₹${advanceAmount.toLocaleString("en-IN")}`}
          </Button>
        </div>
      </div>
    </div>
  );
}
