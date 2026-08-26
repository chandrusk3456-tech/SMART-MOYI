"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function FloatingContactButton() {
  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 md:bottom-7 md:right-7 z-[9999] no-print">
      <Link
        href="/contact"
        aria-label="Contact SMART MOYI"
        className="group relative flex items-center justify-center bg-gradient-to-r from-[#6F3DFF] to-[#8B5CF6] border-2 border-[#D4AF37] text-white rounded-full h-[56px] w-[56px] sm:h-[60px] sm:w-[60px] md:h-[68px] md:w-[68px] md:hover:w-auto md:hover:px-6 shadow-[0_15px_35px_rgba(111,61,255,0.35)] hover:shadow-[0_20px_45px_rgba(212,175,55,0.45)] hover:scale-105 active:scale-95 transition-all duration-300 animate-float-subtle focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:ring-offset-2 focus:ring-offset-[#07030e]"
      >
        {/* Gold Glow Aura */}
        <div className="absolute inset-0 rounded-full bg-[#D4AF37]/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Message Circle Icon */}
        <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7 text-white transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 flex-shrink-0" />

        {/* Desktop Expandable Label */}
        <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-[150px] group-hover:opacity-100 group-hover:ml-2.5 font-bold text-xs tracking-wider uppercase text-white transition-all duration-300 hidden md:inline-block">
          Contact Us
        </span>

        {/* Glassmorphism Tooltip */}
        <div className="absolute bottom-full right-0 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap translate-y-1 group-hover:translate-y-0">
          <div className="bg-[#140f23]/90 backdrop-blur-md border border-[#D4AF37]/40 text-white text-xs px-3.5 py-2 rounded-xl shadow-2xl flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-ping" />
            <span className="font-semibold text-purple-100">
              Need Help? <span className="text-[#f7e7b4]">Contact SMART MOYI</span>
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}
