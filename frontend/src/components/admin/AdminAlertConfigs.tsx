"use client";

import React, { useState } from "react";
import { useAdminState } from "./AdminStateContext";
import { 
  BellRing, 
  Send, 
  RotateCcw, 
  XCircle, 
  CheckCircle, 
  MessageSquare, 
  Sparkles, 
  UserCheck, 
  Plus, 
  Trash2, 
  Smartphone, 
  Mail, 
  MessageCircle,
  Clock,
  Check
} from "lucide-react";

export default function AdminAlertConfigs() {
  const { alerts, updateAlertStatus, pendingAlertsCount } = useAdminState();
  const [filter, setFilter] = useState<"All" | "Pending" | "Sent" | "Cancelled">("All");

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filteredAlerts = alerts.filter(a => {
    if (filter === "All") return true;
    return a.notificationStatus === filter;
  });

  const handleAction = (alertId: string, action: "Send" | "Retry" | "Cancel" | "Mark Sent") => {
    if (action === "Send" || action === "Mark Sent" || action === "Retry") {
      updateAlertStatus(alertId, "Sent");
      showToast(`Simulated Bride Notification ${action === "Retry" ? "re-sent" : "dispatched"}! Status set to Sent.`);
    } else if (action === "Cancel") {
      updateAlertStatus(alertId, "Cancelled");
      showToast("Alert cancelled.");
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#140f23] border border-[#d4af37] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold animate-fade-in no-print">
          <Sparkles className="h-4 w-4 text-[#d4af37]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Page Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Alert Configs &amp; Bride Queue</h1>
          <p className="text-sm text-purple-200/50">
            Automatically populated alert queue for QR Payment and UPI Transfer entries
          </p>
        </div>

        <div className="flex items-center gap-2 bg-purple-950/40 px-4 py-2 rounded-xl border border-[#d4af37]/30 text-xs">
          <BellRing className="h-4 w-4 text-[#d4af37] animate-bounce" />
          <span className="font-bold text-[#f7e7b4]">Pending Alerts: {pendingAlertsCount}</span>
        </div>
      </div>

      {/* SECTION 1: AUTOMATED BRIDE NOTIFICATION QUEUE */}
      <div className="glass-card p-6 border-[#d4af37]/30 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
          <div>
            <h2 className="text-lg font-bold text-[#f7e7b4] font-serif-lux flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-[#d4af37]" />
              <span>Automated Bride Notification Queue</span>
            </h2>
            <p className="text-xs text-purple-200/50">Auto-created whenever a guest pays via QR or UPI</p>
          </div>

          {/* Filter Toggles */}
          <div className="flex bg-purple-950/60 p-1 rounded-xl border border-white/5 text-xs font-semibold">
            {(["All", "Pending", "Sent", "Cancelled"] as const).map((statusFilter) => (
              <button
                key={statusFilter}
                onClick={() => setFilter(statusFilter)}
                className={`px-3 py-1.5 rounded-lg transition-all border-0 cursor-pointer ${
                  filter === statusFilter
                    ? "bg-gold-gradient text-purple-950 font-bold"
                    : "text-purple-300/40 hover:text-white bg-transparent"
                }`}
              >
                {statusFilter}
              </button>
            ))}
          </div>
        </div>

        {/* Alert Cards Grid */}
        <div className="space-y-4">
          {filteredAlerts.map((alert) => (
            <div 
              key={alert.id} 
              className={`p-5 rounded-2xl border transition-all duration-300 space-y-4 ${
                alert.notificationStatus === "Pending"
                  ? "bg-purple-950/30 border-[#d4af37]/40 shadow-lg shadow-[#d4af37]/5"
                  : alert.notificationStatus === "Sent"
                  ? "bg-emerald-950/20 border-emerald-500/20"
                  : "bg-purple-950/10 border-white/5 opacity-60"
              }`}
            >
              {/* Header row */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] font-bold text-xs font-serif-lux">
                    {alert.guestName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white font-serif-lux">{alert.guestName}</h3>
                    <p className="text-[10px] text-purple-200/50">
                      {alert.weddingName} &bull; Bride: <span className="text-[#f7e7b4]">{alert.brideName}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-[#f7e7b4] bg-[#d4af37]/10 px-2.5 py-1 rounded-md border border-[#d4af37]/20">
                    {alert.paymentMethod}
                  </span>
                  
                  <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-md border ${
                    alert.notificationStatus === "Pending"
                      ? "bg-amber-500/10 text-amber-300 border-amber-500/30"
                      : alert.notificationStatus === "Sent"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                      : "bg-rose-500/10 text-rose-300 border-rose-500/30"
                  }`}>
                    Status: {alert.notificationStatus}
                  </span>
                </div>
              </div>

              {/* Data Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-purple-950/40 p-3.5 rounded-xl border border-white/5 text-xs font-sans">
                <div>
                  <span className="text-[9px] uppercase font-bold text-purple-300/40 block">Amount</span>
                  <span className="font-bold text-[#f7e7b4]">₹{alert.amount.toLocaleString("en-IN")}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold text-purple-300/40 block">Transaction ID</span>
                  <span className="font-mono text-purple-200">{alert.transactionId}</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold text-purple-300/40 block">Time</span>
                  <span className="text-purple-200">{alert.time} ({alert.date})</span>
                </div>
                <div>
                  <span className="text-[9px] uppercase font-bold text-purple-300/40 block">Alert Type</span>
                  <span className="text-purple-200 font-semibold">{alert.alertType}</span>
                </div>
              </div>

              {/* Notification Message Box */}
              <div className="bg-[#0b141a] p-4 rounded-xl border border-white/5 text-xs font-mono text-purple-200 leading-relaxed whitespace-pre-line shadow-inner">
                {alert.message}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2 justify-end pt-1">
                <button
                  onClick={() => handleAction(alert.id, "Send")}
                  className="bg-gold-gradient text-purple-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer border-0 shadow-md hover:scale-105 transition-all"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send Notification</span>
                </button>

                <button
                  onClick={() => handleAction(alert.id, "Retry")}
                  className="bg-purple-950/60 hover:bg-purple-950 border border-white/10 text-purple-200 px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Retry</span>
                </button>

                <button
                  onClick={() => handleAction(alert.id, "Mark Sent")}
                  className="bg-emerald-950/40 hover:bg-emerald-950 border border-emerald-500/30 text-emerald-300 px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <CheckCircle className="h-3.5 w-3.5" />
                  <span>Mark Sent</span>
                </button>

                <button
                  onClick={() => handleAction(alert.id, "Cancel")}
                  className="bg-rose-950/40 hover:bg-rose-950 border border-rose-500/30 text-rose-300 px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-all"
                >
                  <XCircle className="h-3.5 w-3.5" />
                  <span>Cancel</span>
                </button>
              </div>
            </div>
          ))}

          {filteredAlerts.length === 0 && (
            <div className="text-center p-8 text-purple-300/40 text-xs font-sans">
              No alerts found for filter "{filter}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
