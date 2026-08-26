"use client";

import React, { useState, useEffect } from "react";
import { User, Mail, Shield, ShieldCheck } from "lucide-react";

export default function UserProfilePage() {
  const [name, setName] = useState("User Organizer");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const match = document.cookie.match(/(^| )auth-token=([^;]+)/);
    if (match && match[2]) {
      try {
        const payload = JSON.parse(Buffer.from(match[2], "base64").toString("utf-8"));
        setName(payload.email.split("@")[0].toUpperCase());
        setEmail(payload.email);
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  return (
    <div className="space-y-8 max-w-2xl font-sans">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">My Profile</h1>
        <p className="text-sm text-purple-200/50">Manage your wedding organizer credentials and preferences</p>
      </div>

      <div className="glass-card p-6 border-white/5 space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-[#d4af37]/10 rounded-full flex items-center justify-center text-[#d4af37] border border-[#d4af37]/35 font-bold text-xl">
            {name[0] || "U"}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white font-serif-lux">{name}</h3>
            <span className="text-[10px] text-purple-300/40 uppercase font-semibold">Wedding Campaign Administrator</span>
          </div>
        </div>

        <hr className="border-white/5" />

        <div className="space-y-4 text-xs">
          <div>
            <span className="text-[10px] uppercase font-bold text-purple-300/60 block mb-1">Display Name</span>
            <div className="relative">
              <User className="absolute left-3 top-3 h-4 w-4 text-purple-300/40" />
              <input 
                type="text" 
                disabled
                value={name}
                className="w-full bg-purple-950/10 border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-purple-300/50 cursor-not-allowed focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-purple-300/60 block mb-1">Email address</span>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-purple-300/40" />
              <input 
                type="email" 
                disabled
                value={email || "user@example.com"}
                className="w-full bg-purple-950/10 border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-purple-300/50 cursor-not-allowed focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-purple-300/60 block mb-1">Access Level</span>
            <div className="relative">
              <Shield className="absolute left-3 top-3 h-4 w-4 text-purple-300/40" />
              <input 
                type="text" 
                disabled
                value="ORGANIZER"
                className="w-full bg-purple-950/10 border border-white/5 rounded-xl pl-9 pr-4 py-2.5 text-purple-300/50 cursor-not-allowed focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-4 flex items-center space-x-1.5 text-xs text-emerald-400 font-semibold uppercase">
          <ShieldCheck className="h-4 w-4" />
          <span>Role-Based Identity Verified</span>
        </div>
      </div>
    </div>
  );
}
