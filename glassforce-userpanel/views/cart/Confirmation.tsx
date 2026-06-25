"use client";

import React from "react";
import Link from "next/link";
import {
    CheckCircle2,
    Download,
    Share2,
    Mail,
    Calendar,
    Clock,
    MapPin,
    Car,
    User,
    Phone,
    ShieldCheck,
    ArrowLeft,
    ArrowRight,
    Headphones,
    Info,
    Check
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Confirmation() {
    return (
        <div className="min-h-screen bg-[#F9FAFB] font-sans pb-20">
            {/* Success Header */}
            <div className="bg-[#16A34A] pt-8 pb-12 text-white text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-black/5 opacity-50"></div>
                <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                    <div className="mb-4 flex justify-center">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30">
                            <CheckCircle2 size={36} className="text-white" strokeWidth={3} />
                        </div>
                    </div>
                    <h1 className="text-[24px] md:text-[28px] font-bold mb-2 tracking-tight">Booking Confirmed!</h1>
                    <p className="text-white/90 text-[13px] md:text-[15px] font-medium mb-6">Your service has been successfully scheduled</p>
                    <div className="inline-flex items-center gap-2 bg-black/20 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md mb-2">
                        <span className="text-[12px] font-medium text-white/70">Booking ID:</span>
                        <span className="text-[13px] font-bold text-white uppercase tracking-wider">GF2826812001</span>
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="max-w-[800px] mx-auto px-5 -mt-7 flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 relative z-20">
                <Button className="w-full sm:w-auto bg-[#122434] hover:bg-[#1A334A] text-white h-[48px] px-8 rounded-[10px] flex gap-2 text-[14px] font-bold shadow-xl transition-all active:scale-95">
                    <Download size={18} /> Download Receipt
                </Button>
                <div className="flex gap-3 w-full sm:w-auto">
                    <Button variant="outline" className="flex-1 sm:flex-none sm:w-auto bg-white border-[#E0E5ED] text-[#122434] h-[48px] px-6 sm:px-8 rounded-[10px] flex gap-2 text-[13px] md:text-[14px] font-bold hover:bg-gray-50 shadow-lg transition-all active:scale-95">
                        <Share2 className="w-4 h-4 md:w-[18px] md:h-[18px]" /> Share
                    </Button>
                    <Button variant="outline" className="flex-1 sm:flex-none sm:w-auto bg-white border-[#E0E5ED] text-[#122434] h-[48px] px-6 sm:px-8 rounded-[10px] flex gap-2 text-[13px] md:text-[14px] font-bold hover:bg-gray-50 shadow-lg transition-all active:scale-95">
                        <Mail className="w-4 h-4 md:w-[18px] md:h-[18px]" /> Email
                    </Button>
                </div>
            </div>

            <div className="max-w-[1000px] mx-auto px-5 mt-12 md:mt-16 space-y-8 md:space-y-10">
                {/* Booking Details Card */}
                <div className="bg-white rounded-[24px] p-5 md:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 border-b border-[#F1F5F9] pb-6 gap-4">
                        <h2 className="text-[18px] md:text-[20px] font-bold md:font-black text-[#122434]">Booking Details</h2>
                        <div className="flex items-center gap-2 text-[#2563EB] bg-[#EFF6FF] px-3 py-1 rounded-full text-[12px] font-bold">
                            <ShieldCheck size={14} /> Verified Booking
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Left Side */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 md:gap-8">
                            <div className="flex gap-4 md:gap-5">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-[#F0F7FF] text-[#133B6C] rounded-[12px] border border-[#E1EFFE] flex items-center justify-center shrink-0">
                                    <Calendar className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-[10px] md:text-[12px] uppercase tracking-wider font-bold text-[#94A3B8]">Service Date & Time</p>
                                    <p className="text-[15px] md:text-[16px] font-bold text-[#122434]">January 25, 2026</p>
                                    <p className="text-[13px] md:text-[14px] font-medium text-[#64748B]">2:00 PM - 4:00 PM</p>
                                </div>
                            </div>

                            <div className="flex gap-4 md:gap-5">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-[#F0F7FF] text-[#133B6C] rounded-[12px] border border-[#E1EFFE] flex items-center justify-center shrink-0">
                                    <Headphones className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-[10px] md:text-[12px] uppercase tracking-wider font-bold text-[#94A3B8]">Service Type</p>
                                    <p className="text-[15px] md:text-[16px] font-bold text-[#122434]">Home Service</p>
                                </div>
                            </div>

                            <div className="flex gap-4 md:gap-5">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-[#F0F7FF] text-[#133B6C] rounded-[12px] border border-[#E1EFFE] flex items-center justify-center shrink-0">
                                    <MapPin className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-[10px] md:text-[12px] uppercase tracking-wider font-bold text-[#94A3B8]">Service Location</p>
                                    <p className="text-[15px] md:text-[16px] font-bold text-[#122434] leading-tight">
                                        123, Park Street, Kolkata - 700016
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 md:gap-5">
                                <div className="w-10 h-10 md:w-12 md:h-12 bg-[#F0F7FF] text-[#133B6C] rounded-[12px] border border-[#E1EFFE] flex items-center justify-center shrink-0">
                                    <Car className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
                                </div>
                                <div className="space-y-0.5">
                                    <p className="text-[10px] md:text-[12px] uppercase tracking-wider font-bold text-[#94A3B8]">Vehicle Details</p>
                                    <p className="text-[15px] md:text-[16px] font-bold text-[#122434]">Mercedes-Benz S-Class</p>
                                    <p className="text-[13px] md:text-[14px] font-medium text-[#64748B]">Variant: S350d (2022)</p>
                                </div>
                            </div>
                        </div>

                        {/* Right Side */}
                        <div className="space-y-6">
                            <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 rounded-[16px] space-y-4 shadow-sm">
                                <div>
                                    <p className="text-[11px] uppercase tracking-widest font-bold text-[#94A3B8] mb-2">Selected Service</p>
                                    <p className="text-[16px] font-bold text-[#122434] leading-tight">Front Windshield Replacement with Sensor</p>
                                </div>
                                <div className="flex items-center gap-2.5 text-[#64748B] text-[13px] font-medium bg-white px-3 py-2 rounded-lg border border-[#E2E8F0]">
                                    <Clock size={16} className="text-[#2563EB]" />
                                    <span>Expected Duration: 2-3 hours</span>
                                </div>
                                <div className="flex items-center gap-2.5 text-[#16A34A] text-[13px] font-bold bg-[#F0FDF4] px-3 py-2 rounded-lg border border-[#BBF7D0]">
                                    <Check size={16} strokeWidth={3} />
                                    <span>1 Year Installation Warranty</span>
                                </div>
                            </div>

                            <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-6 lg:p-6 rounded-[20px] shadow-sm flex flex-col md:flex-row md:items-center gap-6">
                                <div className="space-y-4 flex flex-col items-center md:items-start w-full">
                                    <p className="text-[11px] uppercase tracking-[0.2em] font-bold md:font-black text-[#94A3B8]">Assigned Technician</p>
                                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-5 w-full">
                                        <div className="w-16 h-16 md:w-14 md:h-14 bg-linear-to-br from-[#2563EB] to-[#1E40AF] text-white rounded-full flex items-center justify-center font-bold text-2xl md:text-xl shadow-lg border-2 border-white shrink-0">
                                            RK
                                        </div>
                                        <div className="text-center md:text-left space-y-1">
                                            <p className="text-[17px] md:text-[18px] font-bold md:font-black text-[#122434] leading-tight">Rajesh Kumar</p>
                                            <div className="flex items-center justify-center md:justify-start gap-2.5 text-[#2563EB] font-bold mt-1.5 bg-white md:bg-transparent px-4 py-2 md:p-0 rounded-full border md:border-none border-[#E2E8F0]">
                                                <Phone size={14} className="shrink-0" />
                                                <span className="text-[13px] md:text-[14px] whitespace-nowrap tracking-wide">+91 98765 43210</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-[24px] p-5 md:p-10 shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
                    <h2 className="text-[18px] md:text-[20px] font-bold md:font-black text-[#122434] mb-8">Payment Summary</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center text-[14px]">
                                <span className="text-[#64748B] font-medium">Service Amount</span>
                                <span className="font-bold text-[#122434]">₹6,999</span>
                            </div>
                            <div className="flex justify-between items-center text-[14px]">
                                <span className="text-[#16A34A] font-bold">Advance Paid (30%)</span>
                                <span className="font-bold text-[#16A34A] bg-[#F0FDF4] px-2.5 py-1 rounded-lg text-[13px]">₹2,100</span>
                            </div>
                            <div className="pt-4 mt-2 border-t border-[#F1F5F9] flex justify-between items-end">
                                <div className="space-y-0.5">
                                    <span className="text-[13px] md:text-[14px] font-semibold md:font-bold text-[#122434]">Balance Due</span>
                                    <p className="text-[11px] text-[#94A3B8] font-medium flex items-center gap-1.5 leading-none">
                                        <Info size={12} className="text-[#2563EB]" /> Pay after service
                                    </p>
                                </div>
                                <span className="text-[20px] md:text-[24px] font-bold md:font-black text-[#122434] leading-none">₹4,899</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="bg-[#F8FAFC] border border-[#E2E8F0] px-5 py-4 rounded-[16px] relative overflow-hidden group">
                                <p className="text-[10px] uppercase font-bold md:font-black text-[#94A3B8] tracking-widest mb-1.5">Method</p>
                                <div className="flex items-center justify-between">
                                    <span className="text-[15px] font-bold text-[#122434]">UPI Payment</span>
                                    <div className="w-8 h-8 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-[#2563EB] shadow-sm">
                                        <ShieldCheck size={16} />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-[#F8FAFC] border border-[#E2E8F0] px-5 py-4 rounded-[16px] relative overflow-hidden group">
                                <p className="text-[10px] uppercase font-bold md:font-black text-[#94A3B8] tracking-widest mb-1.5">Transaction ID</p>
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-[13px] font-bold text-[#122434] truncate max-w-[180px]">GF_TXN_987654321</span>
                                    <div className="w-8 h-8 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-[#16A34A] shadow-sm shrink-0">
                                        <CheckCircle2 size={16} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* What Happens Next? */}
                <div className="bg-[#0F1040] rounded-[24px] p-6 md:p-10 text-white shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-40 -mt-40 blur-3xl opacity-20"></div>
                    <h2 className="text-[18px] md:text-[20px] font-bold mb-6 relative z-10">What Happens Next?</h2>

                    <div className="space-y-5 relative z-10">
                        {[
                            { step: "1", title: "Confirmation Call", desc: "Our team will call you 24 hours before the scheduled service to confirm the appointment and address specifics." },
                            { step: "2", title: "Technician Arrival", desc: "Our certified specialist will arrive at your location with all premium equipment and genuine OEM glass parts." },
                            { step: "3", title: "Professional Installation", desc: "Expert replacement with precision tools, ensuring proper adhesive curing and sensor recalibration." },
                            { step: "4", title: "Quality Check & Payment", desc: "After quality inspection and your approval, pay the remaining balance if pending." }
                        ].map((item, idx) => (
                            <div key={idx} className="flex gap-4 items-start">
                                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center shrink-0 font-bold text-[14px] border border-white/20">
                                    {item.step}
                                </div>
                                <div className="space-y-0.5">
                                    <h4 className="text-[16px] font-bold text-white">{item.title}</h4>
                                    <p className="text-white/70 text-[13px] leading-relaxed max-w-2xl">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Important Instructions */}
                <div className="bg-[#FFFBEB] border border-[#FEF3C7] rounded-[20px] p-6 md:p-10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-[#F59E0B] text-white rounded-full flex items-center justify-center shadow-lg transform -rotate-12">
                            <Info size={22} fill="white" className="text-[#F59E0B]" />
                        </div>
                        <h3 className="text-[18px] font-bold text-[#92400E]">Important Care Instructions</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                        {[
                            "Park your vehicle in a safe, covered area during the first 24 hours.",
                            "Avoid driving for 2-3 hours to ensure perfect adhesive bonding.",
                            "Keep windows slightly cracked (1 inch) to equalize interior pressure.",
                            "Strictly avoid automated car washes for at least 48 hours.",
                            "Call us immediately if you hear any wind noise or notice moisture."
                        ].map((text, i) => (
                            <li key={i} className="flex gap-4 text-[14px] text-[#92400E] font-medium leading-relaxed list-none">
                                <Check size={16} strokeWidth={3} className="text-[#F59E0B] shrink-0 mt-1" />
                                {text}
                            </li>
                        ))}
                    </div>
                </div>


                {/* Need Help? Section */}
                <div className="max-w-[800px] mx-auto px-5 py-12 md:py-20 text-center space-y-8 border-t border-[#F1F5F9] mt-10">
                    <div className="space-y-3">
                        <h2 className="text-[20px] md:text-[24px] font-bold md:font-black text-[#122434]">Need Help?</h2>
                        <p className="text-[14px] md:text-[15px] text-[#64748B] max-w-[420px] mx-auto leading-relaxed">
                            If you need to reschedule or have any questions, our support team is available 24/7 to assist you.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-[500px] mx-auto">
                        <Button className="w-full sm:w-auto bg-[#2563EB] hover:bg-[#1E40AF] text-white h-[52px] px-8 rounded-[12px] flex items-center justify-center gap-3 text-[14px] font-bold shadow-lg shadow-blue-100 transition-all active:scale-[0.98] border-none">
                            <Phone size={18} /> Call Support
                        </Button>
                        <Button variant="outline" className="w-full sm:w-auto bg-white border-[#E2E8F0] text-[#122434] h-[52px] px-8 rounded-[12px] flex items-center justify-center gap-3 text-[14px] font-bold hover:bg-gray-50 shadow-sm transition-all active:scale-[0.98]">
                            <Mail size={18} /> Email Us
                        </Button>
                    </div>

                    <div className="pt-4">
                        <Link href="/" className="inline-flex items-center gap-2 text-[#2563EB] font-bold text-[14px] hover:underline transition-all">
                            <ArrowLeft size={16} /> Return to Dashboard
                        </Link>
                    </div>
                </div>
            </div>

        </div>
    );
}
