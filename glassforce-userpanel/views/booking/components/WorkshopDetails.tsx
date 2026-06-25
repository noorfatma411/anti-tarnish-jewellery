"use client";

import React from "react";
import {
    ChevronRight,
    MapPin,
    Phone,
    Clock,
    Calendar,
    User,
    CheckCircle2,
    Headset,
    Wifi,
    Car,
    ShieldCheck,
    Navigation,
    Wrench,
    Users,
    Info
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface WorkshopDetailsProps {
    onBack: () => void;
}

export default function WorkshopDetails({ onBack }: WorkshopDetailsProps) {
    return (
        <div className="w-full bg-[#f9fafb] font-sans min-h-screen pb-20">
            {/* Breadcrumb Bar */}
            <div className="bg-[#133B6C] w-full py-3.5 text-white">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-[13px] flex items-center gap-2">
                    <span className="text-white/70 cursor-pointer hover:text-white transition-all font-medium" onClick={onBack}>My Booking</span>
                    <ChevronRight size={12} className="text-white/40" />
                    <span className="font-bold">Service Provider Details</span>
                </div>
            </div>

            <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-10">
                {/* Header Title Matching My Bookings */}
                <div className="flex flex-col gap-2 mb-8">
                    <div className="flex items-center gap-3">
                        <span className="text-[12px] font-bold text-[#94A3B8] uppercase tracking-widest">Booking: GF-2026-001234</span>
                        <span className="bg-[#DCFCE7] text-[#16A34A] text-[10px] font-bold px-3 py-1 rounded-full border border-[#BBF7D0] uppercase tracking-widest">
                            Confirmed
                        </span>
                    </div>
                    <h1 className="text-[22px] md:text-[26px] font-extrabold text-[#122434] tracking-tight">Service Provider Details</h1>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Left Column - Main Content */}
                    <div className="flex-1 w-full lg:max-w-[65%] space-y-6">
                        {/* Service Provider Info Card */}
                        <div className="bg-white border border-[#E2E8F0] rounded-[24px] p-6 md:p-8 mb-8 md:mb-12 shadow-sm">
                            {/* Service Provider ID Header */}
                            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                                <div className="w-12 h-12 md:w-14 md:h-14 bg-[#234375] rounded-[10px] flex items-center justify-center shrink-0 shadow-sm">
                                    <span className="text-white font-bold text-[18px] md:text-[20px] tracking-tight">GF</span>
                                </div>
                                <div className="space-y-0.5">
                                    <h2 className="text-[17px] md:text-[20px] font-bold text-[#122434] tracking-tight">Glass Force - Mumbai Central</h2>
                                    <p className="text-[12px] md:text-[13px] text-[#94A3B8] font-medium">Authorized Service Partner</p>
                                </div>
                            </div>

                            {/* Address Section */}
                            <div className="bg-[#F4F9FD] rounded-[12px] p-4 md:p-6 mb-4">
                                <div className="flex gap-3 md:gap-4">
                                    <div className="shrink-0 pt-0.5">
                                        <div className="w-6 h-6 flex items-center justify-center">
                                            <MapPin size={18} className="text-[#122434]" />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-[14px] md:text-[15px] font-bold text-[#122434]">Address</h4>
                                        <p className="text-[13px] md:text-[14px] text-[#8292A8] font-medium leading-relaxed">
                                            123, Industrial Area, Plot No. 45, Mumbai Central, Mumbai - 400008, Maharashtra
                                        </p>
                                        <div className="flex items-center gap-3 pt-1 text-[12px] md:text-[13px] font-semibold text-[#133B6C]">
                                            <span>5.2 km</span>
                                            <span className="text-[#94A3B8]/70 font-normal">~15 mins drive</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6 md:mb-8">
                                <div className="bg-[#F4F9FD] rounded-[12px] p-4 flex items-center gap-3">
                                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                                        <Phone size={16} className="text-[#122434]" />
                                    </div>
                                    <div className="space-y-0 overflow-hidden">
                                        <p className="text-[10px] md:text-[11px] font-bold text-[#94A3B8]">Primary Contact</p>
                                        <p className="text-[14px] xs:text-[15px] md:text-[16px] font-bold text-[#122434] whitespace-nowrap">+91 98765 43210</p>
                                    </div>
                                </div>
                                <div className="bg-[#F4F9FD] rounded-[12px] p-4 flex items-center gap-3">
                                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                                        <Phone size={16} className="text-[#122434]" />
                                    </div>
                                    <div className="space-y-0 overflow-hidden">
                                        <p className="text-[10px] md:text-[11px] font-bold text-[#94A3B8]">Alternate Contact</p>
                                        <p className="text-[14px] xs:text-[15px] md:text-[16px] font-bold text-[#122434] whitespace-nowrap">+91 98765 43211</p>
                                    </div>
                                </div>
                            </div>

                            {/* Solid Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                                <Button className="h-[54px] md:h-[58px] flex-1 bg-[#1A365D] hover:bg-[#152C4D] text-white rounded-xl font-bold text-[15px] md:text-[16px] shadow-sm active:scale-[0.98] transition-all">
                                    Call Service Provider
                                </Button>
                                <Button variant="outline" className="h-[54px] md:h-[58px] flex-1 border-[#E2E8F0] text-[#1A365D] hover:bg-[#F8FBFF] hover:border-[#1A365D] rounded-xl font-bold text-[15px] md:text-[16px] active:scale-[0.98] transition-all">
                                    Get Directions
                                </Button>
                            </div>
                        </div>

                        {/* Assigned Technician */}
                        <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
                            <h3 className="text-[17px] md:text-[18px] font-bold text-[#122434] mb-6 md:mb-8 tracking-tight">Assigned Technician</h3>
                            <div className="flex items-start gap-4 md:gap-8">
                                <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-[#F0F7FF] flex items-center justify-center shrink-0">
                                    <User size={28} className="text-[#94A3B8] md:w-10 md:h-10" />
                                </div>
                                <div className="flex-1 space-y-3 md:space-y-4">
                                    <div>
                                        <h4 className="text-[16px] md:text-[18px] font-bold text-[#122434]">Rajesh Kumar</h4>
                                        <p className="text-[11px] md:text-[12px] font-bold text-[#16A34A] uppercase tracking-widest mt-0.5 md:mt-1">Certified Expert • 8 Years Exp.</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] md:text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest">Specialization</p>
                                        <p className="text-[13px] md:text-[14px] font-medium text-[#4A5871]">Premium SUVs, ADAS Calibration, BMW Specialist</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Facilities */}
                        <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
                            <h3 className="text-[17px] md:text-[18px] font-bold text-[#122434] mb-6 md:mb-8 tracking-tight">Service Provider Facilities</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-y-5 gap-x-12">
                                {[
                                    { icon: <ShieldCheck size={16} />, label: "ADAS Calibration Equipment" },
                                    { icon: <Wrench size={16} />, label: "OEM Tools & Equipment" },
                                    { icon: <Wifi size={16} />, label: "Complimentary WIFI" },
                                    { icon: <Clock size={16} />, label: "Climate Controlled Bay" },
                                    { icon: <Users size={16} />, label: "Premium Waiting Lounge" },
                                    { icon: <Car size={16} />, label: "Secured Parking Facility" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 md:gap-4">
                                        <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#F0F7FF] flex items-center justify-center text-[#1A365D]">
                                            {item.icon}
                                        </div>
                                        <span className="text-[13px] md:text-[14px] text-[#4A5871] font-medium">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="w-full lg:w-[32%] top-6 lg:sticky space-y-6">
                        {/* Your Appointment Card - Clean per screenshot */}
                        <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_15px_rgba(0,0,0,0.04)] border border-[#F0F0F0]">
                            <h3 className="text-[17px] md:text-[18px] font-bold text-[#122434] mb-5 md:mb-6">Your Appointment</h3>

                            <div className="space-y-5 md:space-y-6">
                                <div className="flex gap-3 md:gap-4 items-center">
                                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#F0F7FF] flex items-center justify-center shrink-0">
                                        <Clock size={20} className="text-[#1A365D] md:w-6 md:h-6" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="text-[11px] md:text-[12px] text-[#94A3B8] font-medium">Scheduled Date</p>
                                        <p className="text-[14px] md:text-[16px] font-bold text-[#122434]">Tuesday, 20 Jan 2026</p>
                                    </div>
                                </div>
                                <div className="flex gap-3 md:gap-4 items-center">
                                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#F0F7FF] flex items-center justify-center shrink-0">
                                        <Clock size={20} className="text-[#1A365D] md:w-6 md:h-6" />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="text-[11px] md:text-[12px] text-[#94A3B8] font-medium">Time Slot</p>
                                        <p className="text-[14px] md:text-[16px] font-bold text-[#122434]">10:00 AM - 12:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Service Hours Card - Clean per screenshot */}
                        <div className="bg-white rounded-[16px] p-5 md:p-8 shadow-[0_4px_15px_rgba(0,0,0,0.04)] border border-[#F0F0F0]">
                            <h3 className="text-[17px] md:text-[18px] font-bold text-[#122434] mb-5 md:mb-6">Service Hours</h3>
                            <div className="space-y-3 md:space-y-4">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 text-[14px] md:text-[15px]">
                                    <span className="text-[#8E9EB3] font-medium">Mon - Sat</span>
                                    <span className="text-[#122434] font-bold">10:00 AM - 7:00 PM</span>
                                </div>
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 text-[14px] md:text-[15px]">
                                    <span className="text-[#8E9EB3] font-medium">Sunday</span>
                                    <span className="text-[#122434] font-bold">10:00 AM - 2:00 PM</span>
                                </div>
                            </div>
                        </div>

                        {/* Need Help? Card - Gradient Matched with Home Page */}
                        <div
                            className="rounded-[16px] p-6 md:p-8 text-white shadow-xl"
                            style={{ background: 'linear-gradient(135deg, #287FBD 0%, #122434 100%)' }}
                        >
                            <h3 className="text-[17px] md:text-[18px] font-bold mb-3 md:mb-4">Need Help?</h3>
                            <p className="text-white/80 text-[13px] md:text-[14px] leading-relaxed mb-6 md:mb-8">
                                Contact our support team for any queries about your booking.
                            </p>
                            <button className="w-full h-[48px] md:h-[52px] bg-white text-[#133B6C] rounded-[10px] md:rounded-[12px] font-bold text-[14px] md:text-[15px] hover:bg-white/95 transition-all shadow-md active:scale-95">
                                Call Support
                            </button>
                        </div>

                        {/* Alert box Restored */}
                        <div className="bg-[#EFF6FF] border border-[#BFDBFE]/30 p-4 rounded-xl flex items-start gap-3 shadow-xs">
                            <Info size={18} className="text-[#2563EB] shrink-0 mt-0.5" />
                            <p className="text-[12px] text-[#1E40AF] leading-relaxed font-semibold">
                                Please arrive 15 minutes before your slot for a smooth vehicle inspection process.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
