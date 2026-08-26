"use client";

import React, { useState } from "react";
import { Sliders, ShieldCheck } from "lucide-react";

export default function AdminSettingsPage() {
  const [whatsappGate, setWhatsappGate] = useState(true);
  const [smsGate, setSmsGate] = useState(true);

  return (
    <div className="space-y-8 max-w-2xl font-sans">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">System Settings</h1>
        <p className="text-sm text-purple-200/50">Manage global integrations, API credentials, and rate limits</p>
      </div>

      <div className="glass-card p-6 border-white/5 space-y-6">
        <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
          <Sliders className="h-4.5 w-4.5 text-red-400" />
          <span>Global Integration Gateways</span>
        </h3>

        <div className="space-y-4">
          <label className="flex items-center justify-between p-3 rounded-xl bg-purple-950/20 border border-white/5 text-xs text-purple-200 cursor-pointer">
            <div>
              <p className="font-semibold text-white">Meta WhatsApp Cloud API</p>
              <p className="text-[10px] text-purple-300/40 mt-0.5">Toggle automated thank you messages dispatches</p>
            </div>
            <input 
              type="checkbox" 
              checked={whatsappGate}
              onChange={(e) => setWhatsappGate(e.target.checked)}
              className="rounded border-white/10 bg-purple-950 text-red-500 focus:ring-0" 
            />
          </label>

          <label className="flex items-center justify-between p-3 rounded-xl bg-purple-950/20 border border-white/5 text-xs text-purple-200 cursor-pointer">
            <div>
              <p className="font-semibold text-white">Twilio SMS Integration</p>
              <p className="text-[10px] text-purple-300/40 mt-0.5">Toggle billing receipt SMS alerts</p>
            </div>
            <input 
              type="checkbox" 
              checked={smsGate}
              onChange={(e) => setSmsGate(e.target.checked)}
              className="rounded border-white/10 bg-purple-950 text-red-500 focus:ring-0" 
            />
          </label>
        </div>

        <div className="border-t border-white/5 pt-4 flex items-center space-x-1.5 text-xs text-emerald-400 font-semibold uppercase">
          <ShieldCheck className="h-4 w-4" />
          <span>Settings Secure</span>
        </div>
      </div>
    </div>
  );
}
