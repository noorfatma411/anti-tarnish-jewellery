"use client";

import Link from "next/link";
import { ArrowRight, RefreshCcw } from "lucide-react";
import { useState, useRef, KeyboardEvent, useEffect, FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { verifyOtp } from "@/service/authService";
import { useUser } from "@/components/provider/UserProvider";

export default function VerifyOtp() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const { refreshUser } = useUser();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const savedEmail = localStorage.getItem("registrationEmail");
    if (savedEmail) {
      setEmail(savedEmail);
    } else {
      // If no email is found, redirect back to register
      toast.error("Session expired. Please register again.");
      router.push("/register");
    }
  }, [router]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value[value.length - 1];
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const otpString = otp.join("");

    if (otpString.length < 6) {
      toast.error("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);

    try {
      const response = await verifyOtp({ email, otp: otpString });
      if (response.status === "success") {
        toast.success(response.message || "OTP verified successfully!");

        // Save token and user data (if returned)
        if (response.token) localStorage.setItem("token", response.token);
        if (response.data)
          localStorage.setItem("user", JSON.stringify(response.data));

        await refreshUser();

        // Save OTP for reset password step
        localStorage.setItem("verifiedOtp", otpString);

        const isForgotPassword =
          localStorage.getItem("isForgotPassword") === "true";

        if (isForgotPassword) {
          localStorage.removeItem("isForgotPassword");
          router.push("/reset-password");
        } else {
          // Remove the temporary email if it was for registration
          localStorage.removeItem("registrationEmail");
          // Redirect to callbackUrl or home
          router.push(callbackUrl);
        }
      } else {
        toast.error(response.message || "Invalid OTP. Please try again.");
      }
    } catch (error: any) {
      // Global axios interceptor handles most errors, but we catch here just in case
      console.error("Verification failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans overflow-hidden">
      {/* Left Side: Branding and Stats */}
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
              Secure Your <br /> Account Access
            </h1>
            <p className="text-sm text-white/70 leading-relaxed font-light max-w-[380px]">
              We&apos;ve sent a verification code to your registered device. Please
              enter it to continue.
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-10">
            <div>
              <p className="text-2xl font-bold mb-0.5">500+</p>
              <p className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-medium">
                Happy Customers
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold mb-0.5">50+</p>
              <p className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-medium">
                Workshops
              </p>
            </div>
            <div>
              <p className="text-2xl font-bold mb-0.5">12+</p>
              <p className="text-[9px] text-white/50 uppercase tracking-[0.2em] font-medium">
                States
              </p>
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

      {/* Right Side: OTP Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-10 bg-[#F9FAFB]">
        <div className="w-full max-w-[360px]">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8 justify-center">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#133B6C] text-base font-bold text-white shadow-lg">
              GF
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold text-[#133B6C] leading-none">
                Glass Force
              </span>
              <span className="text-[8px] font-medium text-[#A0A0A0] uppercase tracking-wider">
                Premium Auto Glass
              </span>
            </div>
          </div>

          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-[#122434] tracking-tight mb-1.5">
              Verify OTP
            </h2>
            <p className="text-[#A0A0A0] text-[13px] font-medium">
              Enter the 6-digit code sent to you
            </p>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="flex justify-between gap-2">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  disabled={loading}
                  className="w-12 h-14 text-center text-xl font-bold bg-white border border-[#E0E5ED] rounded-xl focus:outline-none focus:ring-4 focus:ring-[#133B6C]/5 focus:border-[#133B6C] transition-all duration-300 disabled:opacity-50"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 bg-[#133B6C] text-white py-3.5 rounded-xl font-bold text-[13px] shadow-lg shadow-[#133B6C]/10 hover:bg-[#1A3154] transition-all duration-300 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Verifying..." : "Verify & Proceed"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-[13px] text-[#A0A0A0] font-medium mb-3">
              Didn&apos;t receive the code?
            </p>
            <button className="flex items-center justify-center gap-2 mx-auto text-[#133B6C] font-bold text-[13px] hover:underline group">
              <RefreshCcw
                size={14}
                className="group-hover:rotate-180 transition-transform duration-500"
              />
              Resend New OTP
            </button>
          </div>

          <p className="mt-12 text-center text-[13px] text-[#A0A0A0] font-medium">
            Back to{" "}
            <Link
              href="/login"
              className="text-[#133B6C] font-bold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
