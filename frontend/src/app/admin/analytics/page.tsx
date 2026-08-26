"use client";

import React, { useState } from "react";
import { BarChart3, TrendingUp, Coins, Activity } from "lucide-react";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-8 max-w-5xl font-sans">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">System Analytics</h1>
        <p className="text-sm text-purple-200/50">Detailed metrics of registry transaction volumes, API calls, and throughput</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 border-white/5 space-y-2">
          <div className="flex justify-between items-center text-xs text-purple-300/40 uppercase">
            <span>Overall Transactions</span>
            <Coins className="h-4.5 w-4.5 text-red-400" />
          </div>
          <h3 className="text-2xl font-bold text-white">₹17,000</h3>
          <p className="text-[10px] text-purple-200/50 font-light">Accumulated across active campaigns</p>
        </div>

        <div className="glass-card p-6 border-white/5 space-y-2">
          <div className="flex justify-between items-center text-xs text-purple-300/40 uppercase">
            <span>API Request Rate</span>
            <Activity className="h-4.5 w-4.5 text-red-400" />
          </div>
          <h3 className="text-2xl font-bold text-white">4.2 req/s</h3>
          <p className="text-[10px] text-purple-200/50 font-light">Peak traffic logged during venue broadcasts</p>
        </div>

        <div className="glass-card p-6 border-white/5 space-y-2">
          <div className="flex justify-between items-center text-xs text-purple-300/40 uppercase">
            <span>Server Response Time</span>
            <TrendingUp className="h-4.5 w-4.5 text-red-400" />
          </div>
          <h3 className="text-2xl font-bold text-white">45 ms</h3>
          <p className="text-[10px] text-purple-200/50 font-light">Global average response latency</p>
        </div>
      </div>
    </div>
  );
}
