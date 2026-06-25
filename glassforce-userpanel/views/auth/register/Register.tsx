"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Lock, ArrowRight, Eye, EyeOff, Phone, User } from "lucide-react";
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
    <div className="flex h-screen w-full bg-[#FDFBF7] font-sans overflow-hidden">
      {/* Left Side: Branding Image */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden flex-col justify-between p-16">
        <Image 
          src="/images/bestseller-ring.png"
          alt="Lumina Jewellery"
          fill
          className="object-cover object-center absolute inset-0 z-0"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/70 z-10" />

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
              Discover <br /> Everyday Luxury.
            </h1>
            <p className="text-sm text-white/80 leading-relaxed font-light max-w-[380px]">
              Join Lumina to unlock exclusive collections, early access to sales, and a beautifully curated shopping experience.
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

      {/* Right Side: Registration Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-6 md:p-10 bg-white shadow-[-10px_0_30px_rgba(0,0,0,0.02)] z-30 overflow-y-auto">
        <div className="w-full max-w-[360px]">
          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center gap-3 mb-6 justify-center">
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

          <div className="text-center mb-6">
            <h2 className="text-2xl font-serif text-[#1A1A1A] tracking-wide mb-1">
              Create Account
            </h2>
            <p className="text-[#666666] text-[12px] font-light">
              Join Lumina for a premium experience.
            </p>
          </div>

          {/* Social Login */}
          <button
            type="button"
            onClick={() => loginWithGoogle()}
            disabled={isGoogleLoading}
            className="w-full flex items-center justify-center gap-2.5 bg-white border border-[#E5E5E5] rounded-none py-3.5 text-[12px] font-semibold tracking-wider uppercase text-[#1A1A1A] hover:border-[#1A1A1A] transition-all duration-300 active:scale-[0.98]"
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
            {isGoogleLoading ? "SIGNING UP..." : "CONTINUE WITH GOOGLE"}
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#F0F0F0]"></div>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-[0.1em] font-semibold">
              <span className="bg-white px-4 text-[#A0A0A0]">
                OR EMAIL
              </span>
            </div>
          </div>

          {/* Registration Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#666666] ml-1 uppercase tracking-widest">
                Full Name
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#D4AF37] transition-colors">
                  <User size={16} strokeWidth={1.5} />
                </div>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="block w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border border-[#E5E5E5] rounded-none text-[13px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all duration-300 [&:-webkit-autofill]:shadow-[inset_0_0_0px_1000px_#FDFBF7]"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#666666] ml-1 uppercase tracking-widest">
                Email Address
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#D4AF37] transition-colors">
                  <Mail size={16} strokeWidth={1.5} />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="block w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border border-[#E5E5E5] rounded-none text-[13px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all duration-300 [&:-webkit-autofill]:shadow-[inset_0_0_0px_1000px_#FDFBF7]"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#666666] ml-1 uppercase tracking-widest">
                Mobile Number
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#D4AF37] transition-colors">
                  <Phone size={16} strokeWidth={1.5} />
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  maxLength={15}
                  className="block w-full pl-11 pr-4 py-3 bg-[#FDFBF7] border border-[#E5E5E5] rounded-none text-[13px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all duration-300 [&:-webkit-autofill]:shadow-[inset_0_0_0px_1000px_#FDFBF7]"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-[#666666] ml-1 uppercase tracking-widest">
                Password
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#A0A0A0] group-focus-within:text-[#D4AF37] transition-colors">
                  <Lock size={16} strokeWidth={1.5} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="block w-full pl-11 pr-11 py-3 bg-[#FDFBF7] border border-[#E5E5E5] rounded-none text-[13px] placeholder:text-[#A0A0A0] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-all duration-300 [&:-webkit-autofill]:shadow-[inset_0_0_0px_1000px_#FDFBF7]"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#A0A0A0] hover:text-[#1A1A1A] transition-colors"
                >
                  {showPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-[#1A1A1A] text-white py-3.5 rounded-none font-semibold tracking-widest uppercase text-[12px] hover:bg-[#D4AF37] transition-colors duration-300 active:scale-[0.98] mt-4 disabled:opacity-70 disabled:cursor-not-allowed shadow-lg"
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
              {!loading && <ArrowRight size={16} strokeWidth={2} />}
            </button>
          </form>

          <p className="mt-5 text-center text-[12px] text-[#666666] font-medium tracking-wide">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#1A1A1A] font-bold hover:text-[#D4AF37] transition-colors uppercase tracking-widest"
            >
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
