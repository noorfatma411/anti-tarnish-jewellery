"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Headphones } from "lucide-react";

export default function FloatingSupportButton() {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href="/support"
      aria-label="Contact Support"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed bottom-7 right-7 z-50 flex items-center group"
      style={{ filter: "drop-shadow(0 8px 24px rgba(18,36,52,0.28))" }}
    >
      {/* Tooltip label */}
      <span
        className={`
                    mr-3 px-3.5 py-1.5 rounded-full bg-[#122434] text-white text-[13px] font-semibold
                    whitespace-nowrap shadow-lg transition-all duration-300
                    ${hovered ? "opacity-100 translate-x-0 pointer-events-auto" : "opacity-0 translate-x-3 pointer-events-none"}
                `}
      >
        Support
      </span>

      {/* Main button circle */}
      <div
        className="relative w-[62px] h-[62px] flex items-center justify-center rounded-full transition-transform duration-200 active:scale-95 group-hover:scale-105"
        style={{
          background: "linear-gradient(135deg, #287FBD 0%, #0e2a3f 100%)",
        }}
      >
        <Headphones className="text-white" size={28} strokeWidth={1.8} />

        {/* Green online dot */}
        <span className="absolute top-[4px] right-[4px] w-[14px] h-[14px] rounded-full bg-[#22c55e] border-2 border-white shadow-sm" />
      </div>
    </Link>
  );
}
