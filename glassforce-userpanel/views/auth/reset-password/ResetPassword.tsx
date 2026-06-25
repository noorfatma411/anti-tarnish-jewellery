"use client";

import Link from "next/link";
import { Lock, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useState, FormEvent, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { resetPassword } from "@/service/authService";

export default function ResetPassword() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: ""
  });

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  useEffect(() => {
    // Get email and possibly OTP from localStorage (set during forgot password/verify flow)
    const savedEmail = localStorage.getItem("registrationEmail");
    const savedOtp = localStorage.getItem("verifiedOtp"); // We'll need to set this in VerifyOtp

    if (savedEmail) {
      setEmail(savedEmail);
    }
    if (savedOtp) {
      setOtp(savedOtp);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (formData.newPassword !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (formData.newPassword.length < 6) {
      toast.error("Password must be at least 6 characters long.");
      return;
    }

    setLoading(true);

    try {
      const response = await resetPassword({
        email,
        password: formData.newPassword,
        confirmPassword: formData.confirmPassword
      });

      if (response.status === "success") {
        toast.success(response.message || "Password reset successfully!");

        // Clean up
        localStorage.removeItem("registrationEmail");
        localStorage.removeItem("verifiedOtp");
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        // Redirect to login
        router.push("/login");
      } else {
        toast.error(response.message || "Failed to reset password.");
      }
    } catch (error: any) {
      console.error("Reset password failed:", error);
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
              Secure Your <br /> New Password
            </h1>
            <p className="text-sm text-white/70 leading-relaxed font-light max-w-[380px]">
              Create a strong password to protect your account and ensure your data remains safe with Glass Force.
            </p>
          </div>

          {/* Stats */}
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
      {/* Right Side: Reset Password Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-10 bg-[#F9FAFB]">
        <div className="w-full max-w-[360px]">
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

          <div className="text-center mb-7">
            <h2 className="text-2xl font-bold text-[#122434] tracking-tight mb-1.5">Set New Password</h2>
            <p className="text-[#A0A0A0] text-[13px] font-medium">Create a secure password for your account</p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#122434] ml-1 uppercase tracking-wide">New Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#133B6C] transition-colors">
                  <Lock size={15} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-11 py-2.5 bg-white border border-[#E0E5ED] rounded-xl text-[13px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#133B6C]/5 focus:border-[#133B6C] transition-all duration-300"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#A0A0A0] hover:text-[#133B6C] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#122434] ml-1 uppercase tracking-wide">Confirm Password</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#133B6C] transition-colors">
                  <Lock size={15} />
                </div>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="block w-full pl-10 pr-11 py-2.5 bg-white border border-[#E0E5ED] rounded-xl text-[13px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#133B6C]/5 focus:border-[#133B6C] transition-all duration-300"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#A0A0A0] hover:text-[#133B6C] transition-colors"
                >
                  {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 bg-[#133B6C] text-white py-3 rounded-xl font-bold text-[13px] shadow-lg shadow-[#133B6C]/10 hover:bg-[#1A3154] transition-all duration-300 active:scale-[0.98] mt-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Resetting Password..." : "Reset Password"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <div className="mt-8 text-center">
            <Link 
              href="/login" 
              className="text-[13px] font-bold text-[#133B6C] hover:underline"
            >
              Back to log in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
