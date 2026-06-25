"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MessageCircle,
  Clock,
  MapPin,
  HelpCircle,
  ChevronRight,
  CheckCircle2,
  X,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// ─── Callback Section ────────────────────────────────────────────────────────
// function CallbackSection() {
//   const [phone, setPhone] = useState("");
//   const [submitted, setSubmitted] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const cleaned = phone.replace(/\s+/g, "");
//     if (!/^[6-9]\d{9}$/.test(cleaned)) {
//       setError("Please enter a valid 10-digit Indian mobile number.");
//       return;
//     }
//     setError("");
//     setSubmitted(true);
//   };

//   return (
//     <div
//       className="relative overflow-hidden rounded-[20px] md:rounded-[24px] p-6 md:p-10 text-white text-center shadow-lg"
//       style={{
//         background: "linear-gradient(135deg, #287FBD 0%, #122434 100%)",
//       }}
//     >
//       <div className="relative z-10 flex flex-col items-center">
//         {submitted ? (
//           <>
//             <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mb-4">
//               <CheckCircle2 size={30} className="text-white" />
//             </div>
//             <h2 className="text-[20px] md:text-[24px] font-extrabold mb-2 tracking-tight">
//               Request Received!
//             </h2>
//             <p className="text-white/80 text-[13px] md:text-[15px] max-w-sm mx-auto leading-relaxed font-medium">
//               We&apos;ll call you on{" "}
//               <span className="text-white font-bold">{phone}</span> within 30
//               minutes during service hours.
//             </p>
//             <button
//               onClick={() => {
//                 setSubmitted(false);
//                 setPhone("");
//               }}
//               className="mt-5 text-white/60 hover:text-white text-[12px] underline underline-offset-2 transition-colors"
//             >
//               Submit another number
//             </button>
//           </>
//         ) : (
//           <>
//             <h2 className="text-[20px] md:text-[26px] font-extrabold mb-2 tracking-tight">
//               Prefer We Call You?
//             </h2>
//             <p className="text-white/80 text-[13px] md:text-[15px] max-w-xl mx-auto mb-6 leading-relaxed font-medium">
//               Leave your number and our support team will get back to you within
//               30 minutes during service hours.
//             </p>
//             <form
//               onSubmit={handleSubmit}
//               className="w-full max-w-md flex flex-col sm:flex-row gap-3"
//             >
//               <div className="flex-1 relative">
//                 <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8292A8] text-[14px] font-bold select-none">
//                   +91
//                 </span>
//                 <input
//                   type="tel"
//                   value={phone}
//                   onChange={(e) => {
//                     setPhone(e.target.value);
//                     setError("");
//                   }}
//                   placeholder="Enter mobile number"
//                   maxLength={10}
//                   className="w-full h-[48px] md:h-[50px] pl-12 pr-4 rounded-[10px] bg-white text-[#122434] text-[14px] font-semibold placeholder:text-[#B0BFCF] outline-none border-2 border-transparent focus:border-white/40 transition-all"
//                 />
//               </div>
//               <Button
//                 type="submit"
//                 className="h-[48px] md:h-[50px] px-7 bg-white text-[#133B6C] hover:bg-gray-50 rounded-[10px] font-bold text-[14px] shadow-sm active:scale-95 transition-all whitespace-nowrap"
//               >
//                 <Phone size={15} className="mr-2" />
//                 Request Callback
//               </Button>
//             </form>
//             {error && (
//               <p className="mt-3 text-[12px] text-red-300 font-medium">
//                 {error}
//               </p>
//             )}
//             <p className="mt-4 text-white/50 text-[11px] font-medium">
//               Mon–Sat 10 AM–7 PM &nbsp;·&nbsp; Sun 10 AM–2 PM
//             </p>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }

// ─── Email Modal ─────────────────────────────────────────────────────────────
function EmailModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,

          ...form,
          subject: `Support Query: ${form.subject}`,
          from_name: form.name,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg bg-white rounded-[24px] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#F1F5F9]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#F3F4F6] flex items-center justify-center">
              <Mail className="text-[#122434]" size={18} />
            </div>
            <div>
              <h3 className="text-[17px] font-extrabold text-[#122434] leading-tight">
                Send us a Message
              </h3>
              <p className="text-[11px] text-[#94A3B8] font-medium">
                noorfatmanoor411@gmail.com
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#F4F6F8] hover:bg-[#E8EDF2] flex items-center justify-center transition-colors"
          >
            <X size={16} className="text-[#64748B]" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          {status === "success" ? (
            <div className="flex flex-col items-center py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-[#E8F5E9] flex items-center justify-center mb-4">
                <CheckCircle2 size={32} className="text-[#2E7D32]" />
              </div>
              <h4 className="text-[18px] font-extrabold text-[#122434] mb-1">
                Message Sent!
              </h4>
              <p className="text-[13px] text-[#64748B] font-medium max-w-xs leading-relaxed">
                Thanks for reaching out. We&apos;ll reply to{" "}
                <span className="text-[#122434] font-bold">{form.email}</span>{" "}
                within 24 hours.
              </p>
              <button
                onClick={onClose}
                className="mt-6 px-6 h-[42px] bg-[#1A365D] hover:bg-[#152C4D] text-white rounded-[10px] font-bold text-[13px] transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[12px] font-bold text-[#4A5871] mb-1.5">
                    Your Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full h-[44px] px-4 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[13px] text-[#122434] font-medium placeholder:text-[#B0BFCF] outline-none focus:border-[#287FBD] focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-bold text-[#4A5871] mb-1.5">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full h-[44px] px-4 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[13px] text-[#122434] font-medium placeholder:text-[#B0BFCF] outline-none focus:border-[#287FBD] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-[12px] font-bold text-[#4A5871] mb-1.5">
                  Subject <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="e.g. Issue with my booking"
                  className="w-full h-[44px] px-4 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[13px] text-[#122434] font-medium placeholder:text-[#B0BFCF] outline-none focus:border-[#287FBD] focus:bg-white transition-all"
                />
              </div>

              {/* Message */}
              <div>
                <label className="block text-[12px] font-bold text-[#4A5871] mb-1.5">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="message"
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Describe your issue or query..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] text-[13px] text-[#122434] font-medium placeholder:text-[#B0BFCF] outline-none focus:border-[#287FBD] focus:bg-white transition-all resize-none"
                />
              </div>

              {status === "error" && (
                <p className="text-[12px] text-red-500 font-medium">
                  Something went wrong. Please try again.
                </p>
              )}

              <Button
                type="submit"
                disabled={status === "loading"}
                className="w-full h-[48px] bg-[#1A365D] hover:bg-[#152C4D] text-white rounded-[10px] font-bold text-[14px] shadow-sm active:scale-95 transition-all disabled:opacity-70"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 size={16} className="mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail size={16} className="mr-2" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Supports() {
  const [emailOpen, setEmailOpen] = useState(false);

  return (
    <div className="w-full bg-[#f9fafb] font-sans min-h-screen">
      {/* Email Modal */}
      {emailOpen && <EmailModal onClose={() => setEmailOpen(false)} />}

      {/* Hero Section */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-10 md:py-16 text-center">
        <h1 className="text-[20px] md:text-[26px] font-extrabold text-[#122434] tracking-tight mb-2">
          How Can We Help?
        </h1>
        <p className="text-[#8292A8] font-medium text-[13px] md:text-[14px] max-w-lg mx-auto leading-relaxed">
          Our support team is here to assist you with any questions or concerns
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pb-20">
        {/* Contact Method Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {/* Call Us Card */}
          <div className="bg-white rounded-[20px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-[#F0F0F0] flex flex-col items-center text-center transition-all group">
            <div className="w-11 h-11 rounded-xl bg-[#F4F9FD] flex items-center justify-center mb-4 md:mb-5">
              <Phone className="text-[#122434]" size={22} />
            </div>
            <h3 className="text-[17px] md:text-[20px] font-bold text-[#122434] mb-1">
              Call Us
            </h3>
            <p className="text-[12px] md:text-[13px] text-[#94A3B8] font-medium mb-3">
              Speak directly with our team
            </p>
            <p className="text-[16px] md:text-[17px] font-bold text-[#122434] mb-5 md:mb-6 tracking-tight">
              +91 98765 43210
            </p>
            <Link href="tel:+919876543210" className="w-full">
              <Button className="w-full h-[48px] md:h-[52px] bg-[#1A365D] hover:bg-[#152C4D] text-white rounded-[10px] font-bold text-[14px] md:text-[15px] shadow-sm">
                <Phone size={16} className="mr-2" />
                Call Now
              </Button>
            </Link>
          </div>

          {/* WhatsApp Card */}
          <div className="bg-white rounded-[20px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-[#F0F0F0] flex flex-col items-center text-center transition-all group">
            <div className="w-11 h-11 rounded-xl bg-[#E8F5E9] flex items-center justify-center mb-4 md:mb-5">
              <MessageCircle className="text-[#2E7D32]" size={22} />
            </div>
            <h3 className="text-[17px] md:text-[20px] font-bold text-[#122434] mb-1">
              WhatsApp
            </h3>
            <p className="text-[12px] md:text-[13px] text-[#94A3B8] font-medium mb-3">
              Quick responses on chat
            </p>
            <p className="text-[16px] md:text-[17px] font-bold text-[#122434] mb-5 md:mb-6 tracking-tight">
              +91 98765 43210
            </p>
            <Link
              href="https://wa.me/919876543210?text=Hi%2C%20I%20need%20help%20with%20my%20Glass%20Force%20service."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <Button
                variant="outline"
                className="w-full h-[48px] md:h-[52px] border-[#25D366] text-[#25D366] hover:bg-[#F0FDF4] hover:border-[#1aad52] rounded-[10px] font-bold text-[14px] md:text-[15px]"
              >
                <MessageCircle size={16} className="mr-2" />
                Chat on WhatsApp
              </Button>
            </Link>
          </div>

          {/* Email Us Card */}
          <div className="bg-white rounded-[20px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-[#F0F0F0] flex flex-col items-center text-center transition-all group">
            <div className="w-11 h-11 rounded-xl bg-[#F3F4F6] flex items-center justify-center mb-4 md:mb-5">
              <Mail className="text-[#122434]" size={22} />
            </div>
            <h3 className="text-[17px] md:text-[20px] font-bold text-[#122434] mb-1">
              Email Us
            </h3>
            <p className="text-[12px] md:text-[13px] text-[#94A3B8] font-medium mb-3">
              Send us a message
            </p>
            <p className="text-[15px] md:text-[17px] font-bold text-[#122434] mb-5 md:mb-6 tracking-tight">
              noorfatmanoor411@gmail.com
            </p>
            <Button
              onClick={() => setEmailOpen(true)}
              variant="outline"
              className="w-full h-[48px] md:h-[52px] border-[#CBD5E1] text-[#1A365D] hover:bg-[#F8FBFF] hover:border-[#1A365D] rounded-[10px] font-bold text-[14px] md:text-[15px]"
            >
              <Mail size={16} className="mr-2" />
              Send Email
            </Button>
          </div>
        </div>

        {/* Lower Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start mb-10">
          {/* Service Hours */}
          <div className="bg-white rounded-[20px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
            <div className="flex items-center gap-3 mb-5 md:mb-6">
              <div className="w-9 h-9 rounded-lg bg-[#234375] flex items-center justify-center">
                <Clock className="text-white" size={18} />
              </div>
              <h3 className="text-[18px] font-bold text-[#122434] tracking-tight">
                Service Hours
              </h3>
            </div>
            <div className="space-y-2.5">
              <div className="bg-[#F4F9FD] rounded-[10px] p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                <span className="text-[12px] sm:text-[13px] font-semibold text-[#8E9EB3]">
                  Mon - Sat
                </span>
                <span className="text-[13px] font-bold text-[#122434]">
                  10:00 AM - 7:00 PM
                </span>
              </div>
              <div className="bg-[#F4F9FD] rounded-[10px] p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
                <span className="text-[12px] sm:text-[13px] font-semibold text-[#8E9EB3]">
                  Sunday
                </span>
                <span className="text-[13px] font-bold text-[#122434]">
                  10:00 AM - 2:00 PM
                </span>
              </div>
            </div>
            <div className="mt-10 pt-8 border-t border-[#F1F5F9]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-[#F4F9FD] flex items-center justify-center">
                  <MapPin className="text-[#122434]" size={18} />
                </div>
                <h3 className="text-[18px] font-bold text-[#122434] tracking-tight">
                  Corporate Office
                </h3>
              </div>
              <p className="text-[14px] text-[#8292A8] font-medium leading-relaxed">
                Glass Force Pvt. Ltd. <br />
                Tower A, Business Park, Andheri East, <br />
                Mumbai - 400069, Maharashtra, India
              </p>
            </div>
          </div>

          {/* Quick Help (FAQs) */}
          <div className="bg-white rounded-[20px] p-6 md:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.03)] border border-[#F0F0F0]">
            <div className="flex items-center gap-3 mb-5 md:mb-6">
              <div className="w-9 h-9 rounded-lg bg-[#234375] flex items-center justify-center">
                <HelpCircle className="text-white" size={18} />
              </div>
              <h3 className="text-[18px] font-bold text-[#122434] tracking-tight">
                Quick Help
              </h3>
            </div>
            <div className="space-y-3">
              {[
                {
                  q: "How do I track my booking?",
                  a: "You can track your booking status through the 'My Bookings' section in your account dashboard. You'll also receive email updates as your service progress.",
                },
                {
                  q: "Can I reschedule my appointment?",
                  a: "Yes, you can reschedule your appointment up to 4 hours before the scheduled time through our app or by calling our support team.",
                },
                {
                  q: "What if I need to cancel my booking?",
                  a: "Cancellations can be made through the app. Please note that advance payments are non-refundable unless cancelled from our side.",
                },
                {
                  q: "How is the home replacement distance calculated?",
                  a: "Distance is calculated from the nearest authorized service center to your provided service address using standard map routing.",
                },
              ].map((item, index) => (
                <FAQItem key={index} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA Card */}
        {/* <CallbackSection /> */}
      </div>
    </div>
  );
}

function FAQItem({ item }: { item: { q: string; a: string } }) {
  const [isOpen, setIsOpen] = React.useState(false);
  return (
    <div className="rounded-[10px] border border-[#F1F5F9] overflow-hidden transition-all duration-300">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-3.5 hover:bg-[#F8FBFF] transition-all group text-left"
      >
        <span
          className={`text-[13px] md:text-[14px] font-bold transition-colors ${isOpen ? "text-[#1A365D]" : "text-[#4A5871] group-hover:text-[#1A365D]"}`}
        >
          {item.q}
        </span>
        <ChevronRight
          size={14}
          className={`text-[#94A3B8] transition-transform duration-300 ${isOpen ? "rotate-90 text-[#1A365D]" : "group-hover:translate-x-1"}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-[200px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="px-4 pb-4 text-[12px] md:text-[13px] text-[#64748B] font-medium border-t border-[#F1F5F9]/50 pt-3 leading-relaxed">
          {item.a}
        </div>
      </div>
    </div>
  );
}
