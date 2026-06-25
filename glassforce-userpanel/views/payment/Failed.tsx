"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { XCircle, RefreshCcw, Headset, FileText, ListOrdered, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "next/navigation";

function FailedContent() {
    const searchParams = useSearchParams();
    const txnid = searchParams.get("txnid");
    const jobId = searchParams.get("jobId");
    const status = searchParams.get("status");

    return (
        <div className="w-full bg-[#f9fafb] font-sans min-h-screen pb-20 pt-10 flex items-center justify-center px-4">
            <div className="max-w-[600px] w-full bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-12 text-center border border-[#F0F0F0] relative overflow-hidden">
                {/* Decorative background circle */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#EF4444]/5 rounded-full blur-3xl pointer-events-none"></div>

                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-20 h-20 md:w-24 md:h-24 bg-[#FEF2F2] rounded-full flex items-center justify-center mb-6 shadow-[0_0_0_8px_rgba(239,68,68,0.1)]">
                        <XCircle className="w-10 h-10 md:w-12 md:h-12 text-[#EF4444]" strokeWidth={2.5} />
                    </div>

                    <h1 className="text-[28px] md:text-[36px] font-extrabold text-[#122434] tracking-tight mb-3">
                        Payment Failed
                    </h1>
                    <p className="text-[#64748B] text-[15px] md:text-[16px] font-medium mb-8 max-w-[400px]">
                        We couldn&apos;t process your payment. Please try again or contact support if the problem persists.
                    </p>

                    <div className="w-full bg-[#F8FBFF] rounded-[16px] p-5 md:p-6 mb-8 border border-[#EBF3FF] text-left">
                        <h3 className="font-bold text-[#122434] mb-4 text-[16px] border-b border-[#EBF3FF] pb-3">Transaction Details</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <span className="text-[#64748B] text-[14px] font-medium flex items-center gap-2">
                                    <FileText size={16} /> Transaction ID
                                </span>
                                <span className="text-[#122434] font-bold text-[14px] break-all max-w-[60%] text-right">
                                    {txnid || "N/A"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[#64748B] text-[14px] font-medium flex items-center gap-2">
                                    <ListOrdered size={16} /> Job ID
                                </span>
                                <span className="text-[#122434] font-bold text-[14px] break-all max-w-[60%] text-right">
                                    {jobId || "N/A"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[#64748B] text-[14px] font-medium flex items-center gap-2">
                                    <XCircle size={16} /> Status
                                </span>
                                <span className="text-[#EF4444] font-extrabold text-[14px] uppercase tracking-wide">
                                    {status || "FAILED"}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 w-full">
                        <Link href="/cart" className="flex-1">
                            <Button
                                variant="outline"
                                className="w-full h-[50px] text-[15px] font-bold border-[#E2E8F0] text-[#133B6C] hover:bg-[#F8FBFF] hover:border-[#133B6C] transition-all rounded-[12px] flex items-center justify-center gap-2"
                            >
                                <RefreshCcw size={18} />
                                Try Again
                            </Button>
                        </Link>
                        <Link href="/support" className="flex-1">
                            <Button
                                className="w-full h-[50px] text-[15px] font-bold bg-[#133B6C] hover:bg-[#0E2A4D] text-white transition-all rounded-[12px] shadow-[0_4px_14px_rgba(19,59,108,0.25)] flex items-center justify-center gap-2"
                            >
                                <Headset size={18} />
                                Contact Support
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function Failed() {
    return (
        <Suspense fallback={
            <div className="w-full min-h-screen flex items-center justify-center bg-[#f9fafb]">
                <Loader2 className="w-8 h-8 text-[#133B6C] animate-spin" />
            </div>
        }>
            <FailedContent />
        </Suspense>
    );
}
