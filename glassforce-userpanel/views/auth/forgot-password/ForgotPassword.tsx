"use client";

import Link from "next/link";
import { Mail, ArrowLeft, ShieldCheck, ArrowRight } from "lucide-react";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { forgotPassword } from "@/service/authService";

export default function ForgotPassword() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await forgotPassword({ email });
      if (response.status === "success") {
        toast.success(response.message || "OTP sent successfully!");
        localStorage.setItem("registrationEmail", email);
        localStorage.setItem("isForgotPassword", "true");
        router.push("/verify-otp");
      } else {
        toast.error(response.message || "Failed to send OTP.");
      }
    } catch (error: any) {
      console.error("Forgot password failed:", error);
      // toast.error("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans overflow-hidden">
      {/* Left Side: Branding and Stats (Consistent with Login/Register) */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#133B6C] flex-col justify-center items-center p-16 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#133B6C] to-[#244787] opacity-50" />
        
        <div className="relative z-10 space-y-12 w-full max-w-[440px]">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-base font-bold shadow-2xl">
              GF
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold leading-tight tracking-tight">
                Glass Force
              </span>
              <span className="text-[8px] font-medium tracking-widest text-white/60 uppercase">
                Premium Auto Glass
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-lg">
            <h1 className="text-3xl font-bold leading-[1.2] tracking-tight mb-5">
              Secure Your Account <br /> with Glass Force
            </h1>
            <p className="text-sm text-white/70 leading-relaxed font-light max-w-[380px]">
              Don't worry if you forgot your password. We'll help you reset it securely so you can get back to managing your bookings.
            </p>
          </div>

          {/* Stats (Keeping consistent for visual flow) */}
          <div className="flex gap-10">
            <div>
              <p className="text-2xl font-bold mb-0.5">500+</p>
              <p className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-medium">Happy Customers</p>
            </div>
            <div>
              <p className="text-2xl font-bold mb-0.5">50+</p>
              <p className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-medium">Workshops</p>
            </div>
            <div>
              <p className="text-2xl font-bold mb-0.5">12+</p>
              <p className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-medium">States</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 left-16 z-10">
          <p className="text-[9px] text-white/30 tracking-wide">
            © 2024 Glass Force. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Side: Forgot Password Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-10 bg-[#F9FAFB]">
        <div className="w-full max-w-[380px]">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8 justify-center">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#133B6C] text-base font-bold text-white shadow-lg">
              GF
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold text-[#133B6C] leading-none">Glass Force</span>
              <span className="text-[8px] font-medium text-[#A0A0A0] uppercase tracking-wider">Premium Auto Glass</span>
            </div>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-[#E0E5ED]">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[#122434] tracking-tight mb-2">Forgot password?</h2>
              <p className="text-[#A0A0A0] text-[13px] font-medium leading-relaxed">
                No worries, we'll send you reset instructions.
              </p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-[#122434] ml-1 uppercase tracking-wide">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#133B6C] transition-colors">
                    <Mail size={16} />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="block w-full pl-11 pr-4 py-3 bg-white border border-[#E0E5ED] rounded-xl text-[14px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#133B6C]/5 focus:border-[#133B6C] transition-all duration-300"
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 bg-[#133B6C] text-white py-3.5 rounded-xl font-bold text-[14px] shadow-lg shadow-[#133B6C]/10 hover:bg-[#1A3154] transition-all duration-300 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="mt-8 text-center">
              <Link 
                href="/login" 
                className="inline-flex items-center gap-2 text-[13px] font-bold text-[#133B6C] hover:text-[#1A3154] transition-colors group"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back to log in
              </Link>
            </div>

            <div className="mt-10 pt-6 border-t border-[#F0F2F5] flex items-center justify-center gap-2 text-[#A0A0A0]">
              <ShieldCheck size={14} className="text-green-500" />
              <span className="text-[11px] font-medium">Protected by enterprise-grade security</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
