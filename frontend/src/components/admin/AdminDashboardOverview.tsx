"use client";

import React from "react";
import { useAdminState } from "./AdminStateContext";
import { 
  Users, 
  Coins, 
  Calendar, 
  BellRing, 
  BookOpen, 
  ShieldCheck, 
  TrendingUp, 
  Activity, 
  CheckCircle2, 
  Clock, 
  Sparkles
} from "lucide-react";

export default function AdminDashboardOverview() {
  const { 
    totalGuests, 
    totalContributions, 
    todayContributions, 
    pendingAlertsCount, 
    memoryBookEntriesCount,
    auditLogs
  } = useAdminState();

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Admin Registry Overview</h1>
        <p className="text-sm text-purple-200/50">Real-time statistics and automated activity audit logs</p>
      </div>

      {/* Top Stat Cards Grid (5 Counters) */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Total Guests */}
        <div className="glass-card p-5 border-white/5 space-y-2 hover:border-[#d4af37]/30 transition-all">
          <div className="flex items-center justify-between text-purple-300/50">
            <span className="text-[9px] uppercase font-bold tracking-wider">Total Guests</span>
            <Users className="h-4 w-4 text-[#d4af37]" />
          </div>
          <p className="text-2xl font-extrabold text-white">{totalGuests}</p>
          <span className="text-[9px] text-emerald-400 font-semibold">100% Synced</span>
        </div>

        {/* Total Contributions */}
        <div className="glass-card p-5 border-[#d4af37]/20 space-y-2 bg-gradient-to-b from-[#d4af37]/5 to-transparent">
          <div className="flex items-center justify-between text-purple-300/50">
            <span className="text-[9px] uppercase font-bold tracking-wider">Total Contributions</span>
            <Coins className="h-4 w-4 text-[#d4af37]" />
          </div>
          <p className="text-2xl font-extrabold text-[#f7e7b4]">₹{totalContributions.toLocaleString("en-IN")}</p>
          <span className="text-[9px] text-[#f7e7b4] font-semibold">Overall Ledger Balance</span>
        </div>

        {/* Today's Contributions */}
        <div className="glass-card p-5 border-white/5 space-y-2 hover:border-[#d4af37]/30 transition-all">
          <div className="flex items-center justify-between text-purple-300/50">
            <span className="text-[9px] uppercase font-bold tracking-wider">Today's Collection</span>
            <Calendar className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-white">₹{todayContributions.toLocaleString("en-IN")}</p>
          <span className="text-[9px] text-purple-300/50 font-semibold">Live Event Today</span>
        </div>

        {/* Pending Alerts */}
        <div className="glass-card p-5 border-amber-500/20 space-y-2 bg-amber-500/5">
          <div className="flex items-center justify-between text-purple-300/50">
            <span className="text-[9px] uppercase font-bold tracking-wider text-amber-300">Pending Alerts</span>
            <BellRing className="h-4 w-4 text-amber-400 animate-bounce" />
          </div>
          <p className="text-2xl font-extrabold text-amber-300">{pendingAlertsCount}</p>
          <span className="text-[9px] text-amber-400/70 font-semibold">Bride Queue</span>
        </div>

        {/* Memory Book Entries */}
        <div className="glass-card p-5 border-white/5 space-y-2 hover:border-[#d4af37]/30 transition-all">
          <div className="flex items-center justify-between text-purple-300/50">
            <span className="text-[9px] uppercase font-bold tracking-wider">Memory Book</span>
            <BookOpen className="h-4 w-4 text-[#d4af37]" />
          </div>
          <p className="text-2xl font-extrabold text-white">{memoryBookEntriesCount}</p>
          <span className="text-[9px] text-purple-300/50 font-semibold">Album Records</span>
        </div>
      </div>

      {/* Audit Log Table Section */}
      <div className="glass-card p-6 border-white/5 space-y-6">
        <div className="flex justify-between items-center border-b border-white/5 pb-4">
          <div>
            <h2 className="text-lg font-bold text-white font-serif-lux flex items-center gap-2">
              <Activity className="h-5 w-5 text-[#d4af37]" />
              <span>Real-Time Audit Log</span>
            </h2>
            <p className="text-xs text-purple-200/50">Chronological activity log recorded for guest entries, alerts &amp; memory book</p>
          </div>

          <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
            <ShieldCheck className="h-4 w-4" />
            <span>Audit Trail Active</span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-purple-300/50 text-[10px] uppercase font-bold">
                <th className="py-3 px-4">Time</th>
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">Admin User</th>
                <th className="py-3 px-4">Audit Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-purple-950/20 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-purple-300/70 whitespace-nowrap">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-purple-300/40" />
                      {log.timestamp}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] uppercase border ${
                      log.action === "Guest Created"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
                        : log.action === "Alert Generated"
                        ? "bg-amber-500/10 text-amber-300 border-amber-500/25"
                        : "bg-purple-500/10 text-purple-300 border-purple-500/25"
                    }`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-purple-200">{log.adminUser}</td>
                  <td className="py-3.5 px-4 text-purple-200/80 font-light">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
