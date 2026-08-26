"use client";

import React, { useState, useEffect } from "react";
import { 
  Heart, 
  Settings, 
  Coins, 
  Users, 
  Plus, 
  Sparkles,
  BookOpen,
  Tv,
  BarChart3,
  MessageSquare,
  ArrowRight
} from "lucide-react";

// Import client sub-view components we already wrote
import GuestEntries from "../../../app/dashboard/entries/page";
import LiveLedDisplay from "../../../app/dashboard/led/page";
import MemoryBook from "../../../app/dashboard/book/page";
import ReportsAndAudits from "../../../app/dashboard/reports/page";
import GuestFeedback from "../../../app/dashboard/feedback/page";
import NotificationSettings from "../../../app/dashboard/settings/page";

const BACKEND_URL = "http://localhost:5000";

export default function UserProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  
  const [summary, setSummary] = useState<any>(null);

  const projects = [
    {
      id: "priya-chandru-2026",
      title: "Priya & Chandru Wedding",
      date: "25 July 2026",
      venue: "Royal Mahal, Madurai",
      status: "Active"
    }
  ];

  useEffect(() => {
    if (selectedProject) {
      const fetchSummary = async () => {
        try {
          const res = await fetch(`${BACKEND_URL}/api/contributions`);
          const data = await res.json();
          setSummary(data.summary || null);
        } catch (err) {
          console.error(err);
        }
      };
      fetchSummary();
    }
  }, [selectedProject]);

  if (!selectedProject) {
    return (
      <div className="space-y-8 max-w-5xl">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Wedding Projects</h1>
          <p className="text-sm text-purple-200/50">Select or initialize a wedding contribution registry</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div key={p.id} className="glass-card p-6 border-[#d4af37]/20 flex flex-col justify-between items-start space-y-6">
              <div className="space-y-2">
                <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  {p.status}
                </span>
                <h3 className="text-xl font-bold text-white font-serif-lux">{p.title}</h3>
                <p className="text-xs text-purple-200/60 font-light">{p.venue} &bull; {p.date}</p>
              </div>

              <button
                onClick={() => setSelectedProject(p.id)}
                className="bg-gold-gradient text-purple-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1 cursor-pointer border-0"
              >
                <span>Manage Registry</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}

          <div className="glass-card p-8 border-dashed border-white/5 flex flex-col justify-center items-center text-center space-y-3 cursor-pointer hover:border-purple-500/30">
            <Plus className="h-6 w-6 text-purple-300/40" />
            <div>
              <p className="text-xs font-semibold text-white">Create New Campaign</p>
              <p className="text-[10px] text-purple-300/40 mt-1">Configure layout, invite accountants, and prepare templates</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tabs layout inside the selected project registry workspace
  const tabs = [
    { id: "overview", label: "Registry Overview", icon: <Heart className="h-4 w-4" /> },
    { id: "entries", label: "Guest Entry Log", icon: <Plus className="h-4 w-4" /> },
    { id: "led", label: "Live Cast LED", icon: <Tv className="h-4 w-4" /> },
    { id: "book", label: "Memory Book", icon: <BookOpen className="h-4 w-4" /> },
    { id: "reports", label: "Reports & Audits", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "feedback", label: "Reviews", icon: <MessageSquare className="h-4 w-4" /> },
    { id: "settings", label: "Alert Configs", icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Back to selector */}
      <div className="flex justify-between items-center no-print">
        <button
          onClick={() => setSelectedProject(null)}
          className="text-xs text-purple-300/40 hover:text-white flex items-center gap-1.5 transition-all border-0 bg-transparent cursor-pointer"
        >
          <span>&larr; Switch Project</span>
        </button>
        <span className="text-xs font-serif-lux text-[#f7e7b4] font-semibold">Priya &amp; Chandru Registry Workspace</span>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/5 space-x-2 overflow-x-auto pb-1 no-print">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex items-center gap-2 py-2.5 px-4 text-xs font-semibold rounded-t-xl transition-all border-0 cursor-pointer ${
              activeTab === t.id 
                ? "bg-purple-950/60 border-t border-x border-[#d4af37]/30 text-[#f7e7b4]" 
                : "text-purple-300/40 hover:text-white bg-transparent"
            }`}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* Content wrapper depending on active tab */}
      <div className="mt-4">
        {activeTab === "overview" && (
          <div className="space-y-6 max-w-4xl">
            <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-950/40 to-black border border-white/5">
              <h2 className="text-3xl font-serif-lux font-bold text-white mb-2">Campaign Registry Summary</h2>
              <p className="text-xs text-purple-200/50 max-w-md font-light leading-relaxed">
                Aggregated financial stats for Priya &amp; Chandru's wedding campaign logs. Double-check manual and digital ledger drawer balances.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="glass-card p-6 border-white/5">
                <span className="text-[10px] uppercase font-bold text-purple-300/40 block">Total Collection</span>
                <p className="text-2xl font-bold text-[#f7e7b4] mt-1">₹{summary?.totalCollection.toLocaleString("en-IN") || "0"}</p>
              </div>

              <div className="glass-card p-6 border-white/5">
                <span className="text-[10px] uppercase font-bold text-purple-300/40 block">Guests Checked In</span>
                <p className="text-2xl font-bold text-white mt-1">{summary?.guestCount || "0"}</p>
              </div>

              <div className="glass-card p-6 border-white/5">
                <span className="text-[10px] uppercase font-bold text-purple-300/40 block">Average Contribution</span>
                <p className="text-2xl font-bold text-white mt-1">₹{summary && summary.guestCount > 0 ? Math.round(summary.averageContr).toLocaleString("en-IN") : "0"}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "entries" && <GuestEntries />}
        {activeTab === "led" && <LiveLedDisplay />}
        {activeTab === "book" && <MemoryBook />}
        {activeTab === "reports" && <ReportsAndAudits />}
        {activeTab === "feedback" && <GuestFeedback />}
        {activeTab === "settings" && <NotificationSettings />}
      </div>
    </div>
  );
}
