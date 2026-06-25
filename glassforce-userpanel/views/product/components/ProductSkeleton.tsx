import React from "react";

export default function ProductSkeleton() {
  return (
    <div className="bg-white rounded-[12px] p-4 shadow-[0_2px_15px_rgba(0,0,0,0.02)] border border-[#F0F0F0] flex flex-col h-full">
      <div className="w-full h-[180px] bg-slate-100 rounded-lg mb-4 animate-pulse"></div>
      <div className="flex flex-col flex-1">
        <div className="w-20 h-4 bg-slate-100 rounded-full mb-2 animate-pulse"></div>
        <div className="w-3/4 h-6 bg-slate-100 rounded mb-2 animate-pulse"></div>
        <div className="w-1/2 h-4 bg-slate-100 rounded mb-2 animate-pulse"></div>
        <div className="w-full h-4 bg-slate-100 rounded mb-4 animate-pulse"></div>
        <div className="w-full h-px bg-[#F1F5F9] mb-4"></div>
        <div className="flex items-end justify-between mt-auto pt-2">
          <div className="flex flex-col gap-1">
            <div className="w-16 h-3 bg-slate-100 rounded animate-pulse"></div>
            <div className="w-24 h-6 bg-slate-100 rounded animate-pulse"></div>
          </div>
          <div className="w-24 h-[38px] bg-slate-100 rounded-[8px] animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
