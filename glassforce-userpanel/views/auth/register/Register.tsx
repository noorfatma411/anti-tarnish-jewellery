"use client";

import Link from "next/link";
import { Mail, Lock, ArrowRight, Eye, EyeOff, Phone } from "lucide-react";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { registerUser, googleLogin } from "@/service/authService";
import { useGoogleLogin } from "@react-oauth/google";

export default function Register() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleLoginSuccess = async (tokenResponse: any) => {
    setIsGoogleLoading(true);
    try {
      const response = await googleLogin({
        idToken: tokenResponse.access_token,
      });
      if (response.status === "success") {
        toast.success(response.message || "Logged in successfully!");
        localStorage.setItem("token", response.token);
        localStorage.setItem("user", JSON.stringify(response.data));
        router.push("/");
      } else {
        toast.error(response.message || "Google Login failed.");
      }
    } catch (error: any) {
      console.error("Google Login failed:", error);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const loginWithGoogle = useGoogleLogin({
    onSuccess: handleGoogleLoginSuccess,
    onError: () => toast.error("Google Login Failed"),
  });

  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await registerUser(formData);
      if (response.status === "success") {
        toast.success(response.message || "Registration successful! OTP sent.");
        // Store email for OTP verification if needed, or pass via query param
        localStorage.setItem("registrationEmail", formData.email);
        router.push("/verify-otp");
      } else {
        toast.error(
          response.message || "Registration failed. Please try again.",
        );
      }
    } catch (error: any) {
      // Errors are handled by axiosInstance interceptor (toasts shown)
      console.error("Registration failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-white font-sans overflow-hidden">
      {/* Left Side: Branding and Stats */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#133B6C] flex-col justify-center items-center p-16 text-white relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#244787] rounded-full blur-[120px] opacity-40" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#1A3154] rounded-full blur-[100px] opacity-40" />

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
              Premium Glass <br /> Replacement at <br /> Your Doorstep
            </h1>
            <p className="text-sm text-white/70 leading-relaxed font-light max-w-[380px]">
              Experience hassle-free automobile glass replacement with OEM-grade
              quality and trusted workshops across India.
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

        {/* Footer (Absolute Bottom) */}
        <div className="absolute bottom-8 left-16 z-10">
          <p className="text-[9px] text-white/30 tracking-wide">
            © 2024 Glass Force. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right Side: Registration Form */}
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

          <div className="text-center mb-7">
            <h2 className="text-2xl font-bold text-[#122434] tracking-tight mb-1.5">
              Create Account
            </h2>
            <p className="text-[#A0A0A0] text-[13px] font-medium">
              Join Glass Force for premium service
            </p>
          </div>

          {/* Social Login */}
          <button
            type="button"
            onClick={() => loginWithGoogle()}
            disabled={isGoogleLoading}
            className="w-full flex items-center justify-center gap-2.5 bg-white border border-[#E0E5ED] rounded-xl py-3 text-[12px] font-bold text-[#122434] shadow-sm hover:shadow-md hover:bg-gray-50 transition-all duration-300 active:scale-[0.98]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            {isGoogleLoading ? "Signing in..." : "Continue with Google"}
          </button>

          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E0E5ED]"></div>
            </div>
            <div className="relative flex justify-center text-[9px] uppercase tracking-[0.1em] font-bold">
              <span className="bg-[#F9FAFB] px-3 text-[#A0A0A0]">
                or continue with email
              </span>
            </div>
          </div>

          {/* Registration Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#122434] ml-1 uppercase tracking-wide">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className="block w-full px-4 py-2.5 bg-white border border-[#E0E5ED] rounded-xl text-[13px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#133B6C]/5 focus:border-[#133B6C] transition-all duration-300"
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#122434] ml-1 uppercase tracking-wide">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#133B6C] transition-colors">
                  <Mail size={15} />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="block w-full pl-10 pr-4 py-2.5 bg-white border border-[#E0E5ED] rounded-xl text-[13px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#133B6C]/5 focus:border-[#133B6C] transition-all duration-300"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-[#122434] ml-1 uppercase tracking-wide">
                Mobile Number
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#133B6C] transition-colors">
                  <Phone size={15} />
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  maxLength={15}
                  className="block w-full pl-10 pr-4 py-2.5 bg-white border border-[#E0E5ED] rounded-xl text-[13px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-4 focus:ring-[#133B6C]/5 focus:border-[#133B6C] transition-all duration-300"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center px-1">
                <label className="text-[11px] font-bold text-[#122434] uppercase tracking-wide">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-[10px] font-bold text-[#133B6C] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#133B6C] transition-colors">
                  <Lock size={15} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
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

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2.5 bg-[#133B6C] text-white py-3 rounded-xl font-bold text-[13px] shadow-lg shadow-[#133B6C]/10 hover:bg-[#1A3154] transition-all duration-300 active:scale-[0.98] mt-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? "Creating Account..." : "Create Account"}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="mt-8 text-center text-[13px] text-[#A0A0A0] font-medium">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#133B6C] font-bold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
