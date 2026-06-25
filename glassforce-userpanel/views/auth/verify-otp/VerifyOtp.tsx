"use client";

import Link from "next/link";
import Image from "next/image";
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
    <div className="flex h-screen w-full bg-[#FDFBF7] font-sans overflow-hidden">
      {/* Left Side: Branding Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-16">
        <Image 
          src="/images/carousel-v2-2.png"
          alt="Lumina Jewellery"
          fill
          className="object-cover object-center absolute inset-0 z-0"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/60 z-10" />

        <div className="relative z-20 space-y-12 w-full max-w-[440px]">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] text-white text-lg font-serif italic shadow-2xl">
              L
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-serif text-white tracking-wide">
                Lumina
              </span>
              <span className="text-[9px] font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                Premium Jewellery
              </span>
            </div>
          </div>
        </div>

        {/* Content & Stats at Bottom */}
        <div className="relative z-20 w-full max-w-[440px] mt-auto">
          <div className="mb-10">
            <h1 className="text-4xl font-serif text-white leading-tight tracking-wide mb-4">
              Secure Your <br /> Access.
            </h1>
            <p className="text-sm text-white/80 leading-relaxed font-light max-w-[380px]">
              We&apos;ve sent a verification code to your registered email. Please enter it to continue.
            </p>
          </div>

          {/* Pillars */}
          <div className="flex gap-8 border-t border-white/20 pt-6">
            <div>
              <p className="text-lg font-serif text-white mb-1">18k Gold</p>
              <p className="text-[9px] text-[#D4AF37] uppercase tracking-[0.2em] font-medium">
                Premium Plating
              </p>
            </div>
            <div>
              <p className="text-lg font-serif text-white mb-1">Anti-Tarnish</p>
              <p className="text-[9px] text-[#D4AF37] uppercase tracking-[0.2em] font-medium">
                Water-Resistant
              </p>
            </div>
            <div>
              <p className="text-lg font-serif text-white mb-1">Lifetime</p>
              <p className="text-[9px] text-[#D4AF37] uppercase tracking-[0.2em] font-medium">
                Shine Guarantee
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side: OTP Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-10 bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.02)] z-30 overflow-y-auto">
        <div className="w-full max-w-[360px]">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-3 mb-10 justify-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] text-white text-lg font-serif italic shadow-lg">
              L
            </div>
            <div className="flex flex-col text-center">
              <span className="text-xl font-serif text-[#1A1A1A] tracking-wide">
                Lumina
              </span>
              <span className="text-[9px] font-semibold text-[#D4AF37] uppercase tracking-[0.2em]">
                Premium Jewellery
              </span>
            </div>
          </div>

          <div className="text-center mb-10">
            <h2 className="text-3xl font-serif text-[#1A1A1A] tracking-wide mb-2">
              Verify OTP
            </h2>
            <p className="text-[#666666] text-[13px] font-light">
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
                  className="w-12 h-14 text-center text-xl font-serif bg-[#FDFBF7] border border-[#E5E5E5] rounded-none focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all duration-300 disabled:opacity-50 text-[#1A1A1A]"
                />
              ))}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-[#1A1A1A] text-white py-4 rounded-none font-semibold tracking-widest uppercase text-[12px] hover:bg-[#D4AF37] transition-colors duration-300 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? "VERIFYING..." : "VERIFY & PROCEED"}
              {!loading && <ArrowRight size={16} strokeWidth={2} />}
            </button>
          </form>

          <div className="mt-10 text-center">
            <p className="text-[12px] text-[#666666] font-medium mb-3 tracking-wide">
              Didn&apos;t receive the code?
            </p>
            <button className="flex items-center justify-center gap-2 mx-auto text-[#1A1A1A] font-bold text-[11px] hover:text-[#D4AF37] transition-colors uppercase tracking-widest group">
              <RefreshCcw
                size={14}
                className="group-hover:rotate-180 transition-transform duration-500"
              />
              Resend New OTP
            </button>
          </div>

          <p className="mt-12 text-center text-[12px] text-[#666666] font-medium tracking-wide">
            Back to{" "}
            <Link
              href="/login"
              className="text-[#1A1A1A] font-bold hover:text-[#D4AF37] transition-colors uppercase tracking-widest"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
