"use client";

import React from "react";
import {
    ChevronRight,
    MapPin,
    Phone,
    Clock,
    User,
    CheckCircle2,
    Info,
    Gift,
    Shield,
    Coffee,
    Sparkles,
    Sofa
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface OrderDetailsProps {
    onBack: () => void;
}

export default function OrderDetails({ onBack }: OrderDetailsProps) {
    return (
        <div className="w-full bg-[#FDFBF7] font-sans min-h-screen pb-20">
            {/* Breadcrumb Bar */}
            <div className="bg-[#1A1A1A] w-full py-4 text-white font-serif">
                <div className="max-w-[1400px] mx-auto px-6 md:px-10 text-[12px] flex items-center gap-3 tracking-widest uppercase">
                    <span className="text-white/60 cursor-pointer hover:text-[#D4AF37] transition-colors" onClick={onBack}>My Orders</span>
                    <ChevronRight size={12} className="text-white/40" />
                    <span className="text-[#D4AF37]">Order Details</span>
                </div>
            </div>

            <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-10">
                {/* Header Title Matching My Bookings */}
                <div className="flex flex-col gap-2 mb-8">
                    <div className="flex items-center gap-3">
                        <span className="text-[11px] font-bold text-[#A0A0A0] uppercase tracking-widest">Order: LM-2026-001234</span>
                        <span className="bg-[#1A1A1A] text-white text-[9px] font-bold px-3 py-1 rounded-none uppercase tracking-widest">
                            Confirmed
                        </span>
                    </div>
                    <h1 className="text-[28px] md:text-[32px] font-serif text-[#1A1A1A] tracking-wide">Order Details</h1>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Left Column - Main Content */}
                    <div className="flex-1 w-full lg:max-w-[65%] space-y-6">
                        {/* Service Provider Info Card */}
                        <div className="bg-white border border-[#E5E5E5] rounded-none p-6 md:p-8 mb-8 md:mb-12">
                            {/* Service Provider ID Header */}
                            <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                                <div className="w-12 h-12 md:w-14 md:h-14 bg-[#1A1A1A] rounded-none flex items-center justify-center shrink-0">
                                    <span className="text-[#D4AF37] font-serif italic text-[22px] md:text-[24px]">L</span>
                                </div>
                                <div className="space-y-0.5">
                                    <h2 className="text-[17px] md:text-[20px] font-serif text-[#1A1A1A] tracking-wide">Lumina Flagship Boutique</h2>
                                    <p className="text-[11px] md:text-[12px] text-[#A0A0A0] font-bold uppercase tracking-widest">Authorized Store</p>
                                </div>
                            </div>

                            {/* Address Section */}
                            <div className="bg-[#FDFBF7] border border-[#E5E5E5] rounded-none p-4 md:p-6 mb-4">
                                <div className="flex gap-3 md:gap-4">
                                    <div className="shrink-0 pt-0.5">
                                        <div className="w-6 h-6 flex items-center justify-center">
                                            <MapPin size={18} className="text-[#D4AF37]" strokeWidth={1.5} />
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-[12px] md:text-[13px] font-bold text-[#1A1A1A] uppercase tracking-widest">Address</h4>
                                        <p className="text-[13px] md:text-[14px] text-[#666666] font-medium leading-relaxed">
                                            123, Luxury Avenue, High Street, Mumbai - 400001, Maharashtra
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6 md:mb-8">
                                <div className="bg-[#FDFBF7] border border-[#E5E5E5] rounded-none p-4 flex items-center gap-3">
                                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                                        <Phone size={16} className="text-[#D4AF37]" strokeWidth={1.5} />
                                    </div>
                                    <div className="space-y-0 overflow-hidden">
                                        <p className="text-[9px] md:text-[10px] font-bold text-[#A0A0A0] uppercase tracking-widest">Primary Contact</p>
                                        <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A] whitespace-nowrap">+91 98765 43210</p>
                                    </div>
                                </div>
                                <div className="bg-[#FDFBF7] border border-[#E5E5E5] rounded-none p-4 flex items-center gap-3">
                                    <div className="w-5 h-5 flex items-center justify-center shrink-0">
                                        <Phone size={16} className="text-[#D4AF37]" strokeWidth={1.5} />
                                    </div>
                                    <div className="space-y-0 overflow-hidden">
                                        <p className="text-[9px] md:text-[10px] font-bold text-[#A0A0A0] uppercase tracking-widest">Concierge</p>
                                        <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A] whitespace-nowrap">+91 98765 43211</p>
                                    </div>
                                </div>
                            </div>

                            {/* Solid Action Buttons */}
                            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                                <Button className="h-[50px] md:h-[54px] flex-1 bg-[#1A1A1A] hover:bg-[#D4AF37] text-white rounded-none font-bold text-[12px] uppercase tracking-widest transition-all">
                                    Contact Boutique
                                </Button>
                                <Button variant="outline" className="h-[50px] md:h-[54px] flex-1 border-[#E5E5E5] text-[#1A1A1A] hover:bg-[#FDFBF7] hover:border-[#1A1A1A] rounded-none font-bold text-[12px] uppercase tracking-widest transition-all">
                                    Get Directions
                                </Button>
                            </div>
                        </div>

                        {/* Assigned Technician */}
                        <div className="bg-white rounded-none p-5 md:p-8 border border-[#E5E5E5]">
                            <h3 className="text-[16px] md:text-[18px] font-serif text-[#1A1A1A] mb-6 md:mb-8 tracking-wide">Boutique Concierge</h3>
                            <div className="flex items-start gap-4 md:gap-8">
                                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#FDFBF7] flex items-center justify-center shrink-0 border border-[#E5E5E5]">
                                    <User size={24} className="text-[#D4AF37]" strokeWidth={1.5} />
                                </div>
                                <div className="flex-1 space-y-3 md:space-y-4">
                                    <div>
                                        <h4 className="text-[16px] md:text-[18px] font-bold text-[#1A1A1A]">Isabella Sharma</h4>
                                        <p className="text-[10px] font-bold text-[#D4AF37] uppercase tracking-widest mt-0.5 md:mt-1">Senior Jewellery Consultant</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[9px] font-bold text-[#A0A0A0] uppercase tracking-widest">Expertise</p>
                                        <p className="text-[12px] md:text-[13px] font-medium text-[#666666]">Custom Fittings, Bridal Collections, Styling Consultations</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Facilities */}
                        <div className="bg-white rounded-none p-5 md:p-8 border border-[#E5E5E5]">
                            <h3 className="text-[16px] md:text-[18px] font-serif text-[#1A1A1A] mb-6 md:mb-8 tracking-wide">Boutique Experience</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-y-5 gap-x-12">
                                {[
                                    { icon: <Sofa size={16} strokeWidth={1.5} />, label: "Private VIP Lounge" },
                                    { icon: <Sparkles size={16} strokeWidth={1.5} />, label: "Complimentary Cleaning" },
                                    { icon: <Coffee size={16} strokeWidth={1.5} />, label: "Premium Beverages" },
                                    { icon: <Shield size={16} strokeWidth={1.5} />, label: "Secure Vault Services" },
                                    { icon: <Gift size={16} strokeWidth={1.5} />, label: "Luxury Gifting Options" },
                                    { icon: <User size={16} strokeWidth={1.5} />, label: "One-on-One Styling" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 md:gap-4">
                                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-none bg-[#FDFBF7] border border-[#E5E5E5] flex items-center justify-center text-[#D4AF37]">
                                            {item.icon}
                                        </div>
                                        <span className="text-[12px] md:text-[13px] text-[#666666] font-medium">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="w-full lg:w-[32%] top-6 lg:sticky space-y-6">
                        {/* Your Appointment Card */}
                        <div className="bg-white rounded-none p-5 md:p-8 border border-[#E5E5E5]">
                            <h3 className="text-[16px] md:text-[18px] font-serif text-[#1A1A1A] mb-5 md:mb-6 tracking-wide">Pickup Details</h3>

                            <div className="space-y-5 md:space-y-6">
                                <div className="flex gap-3 md:gap-4 items-center">
                                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-none bg-[#FDFBF7] border border-[#E5E5E5] flex items-center justify-center shrink-0">
                                        <Clock size={18} className="text-[#D4AF37]" strokeWidth={1.5} />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="text-[10px] text-[#A0A0A0] font-bold uppercase tracking-widest">Scheduled Date</p>
                                        <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A]">Tuesday, 20 Jan 2026</p>
                                    </div>
                                </div>
                                <div className="flex gap-3 md:gap-4 items-center">
                                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-none bg-[#FDFBF7] border border-[#E5E5E5] flex items-center justify-center shrink-0">
                                        <Clock size={18} className="text-[#D4AF37]" strokeWidth={1.5} />
                                    </div>
                                    <div className="space-y-0.5">
                                        <p className="text-[10px] text-[#A0A0A0] font-bold uppercase tracking-widest">Time Slot</p>
                                        <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A]">10:00 AM - 12:00 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Service Hours Card */}
                        <div className="bg-white rounded-none p-5 md:p-8 border border-[#E5E5E5]">
                            <h3 className="text-[16px] md:text-[18px] font-serif text-[#1A1A1A] mb-5 md:mb-6 tracking-wide">Boutique Hours</h3>
                            <div className="space-y-3 md:space-y-4">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 text-[12px] md:text-[13px]">
                                    <span className="text-[#666666] font-medium">Mon - Sat</span>
                                    <span className="text-[#1A1A1A] font-bold">10:00 AM - 7:00 PM</span>
                                </div>
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0 text-[12px] md:text-[13px]">
                                    <span className="text-[#666666] font-medium">Sunday</span>
                                    <span className="text-[#1A1A1A] font-bold">10:00 AM - 2:00 PM</span>
                                </div>
                            </div>
                        </div>

                        {/* Need Help? Card */}
                        <div className="rounded-none p-6 md:p-8 text-white bg-[#1A1A1A]">
                            <h3 className="text-[16px] md:text-[18px] font-serif mb-3 md:mb-4 tracking-wide text-[#D4AF37]">Need Assistance?</h3>
                            <p className="text-white/80 text-[12px] md:text-[13px] leading-relaxed mb-6 md:mb-8 font-light">
                                Contact our support concierge for any queries regarding your order.
                            </p>
                            <button className="w-full h-[48px] bg-white text-[#1A1A1A] rounded-none font-bold text-[12px] uppercase tracking-widest hover:bg-[#D4AF37] hover:text-white transition-all active:scale-98">
                                Call Support
                            </button>
                        </div>

                        {/* Alert box */}
                        <div className="bg-[#FDFBF7] border border-[#D4AF37]/50 p-4 rounded-none flex items-start gap-3">
                            <Info size={16} className="text-[#D4AF37] shrink-0 mt-0.5" strokeWidth={2} />
                            <p className="text-[11px] text-[#1A1A1A] leading-relaxed font-semibold">
                                Please bring a valid ID matching your order name for a seamless pickup experience.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
