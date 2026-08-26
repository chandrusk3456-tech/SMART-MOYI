"use client";

import React, { useState } from "react";
import { 
  Heart, 
  Settings, 
  Plus, 
  BookOpen, 
  Tv, 
  BarChart3, 
  MessageSquare,
  QrCode,
  FolderPlus
} from "lucide-react";

import { AdminStateProvider, useAdminState } from "@/components/admin/AdminStateContext";
import AdminDashboardOverview from "@/components/admin/AdminDashboardOverview";
import AdminGuestEntry from "@/components/admin/AdminGuestEntry";
import AdminAlertConfigs from "@/components/admin/AdminAlertConfigs";
import AdminMemoryBook from "@/components/admin/AdminMemoryBook";
import AdminQrImageManager from "@/components/admin/AdminQrImageManager";
import WeddingProjectRegistry from "@/components/admin/WeddingProjectRegistry";

import LiveLedDisplay from "../../../app/dashboard/led/page";
import ReportsAndAudits from "../../../app/dashboard/reports/page";
import GuestFeedback from "../../../app/dashboard/feedback/page";

function AdminDashboardContent() {
  const { activeProject } = useAdminState();
  const [activeTab, setActiveTab] = useState("registry");

  const tabs = [
    { id: "registry", label: "Wedding Project Registry", icon: <FolderPlus className="h-4 w-4 text-[#d4af37]" /> },
    { id: "overview", label: "Registry Overview", icon: <Heart className="h-4 w-4" /> },
    { id: "entries", label: "Guest Entry Log", icon: <Plus className="h-4 w-4" /> },
    { id: "qr", label: "Payment QR Image", icon: <QrCode className="h-4 w-4" /> },
    { id: "settings", label: "Alert Configs", icon: <Settings className="h-4 w-4" /> },
    { id: "book", label: "Memory Book", icon: <BookOpen className="h-4 w-4" /> },
    { id: "led", label: "Live Cast LED", icon: <Tv className="h-4 w-4" /> },
    { id: "reports", label: "Reports & Audits", icon: <BarChart3 className="h-4 w-4" /> },
    { id: "feedback", label: "Reviews", icon: <MessageSquare className="h-4 w-4" /> },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center no-print">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Admin Control Workspace</h1>
          <p className="text-sm text-purple-200/50">
            Active Registry: <span className="text-[#f7e7b4] font-bold">{activeProject?.weddingName || "Priya & Chandru's Wedding"}</span>
          </p>
        </div>
        <span className="text-xs font-serif-lux text-[#f7e7b4] font-semibold bg-[#d4af37]/10 px-3 py-1.5 rounded-xl border border-[#d4af37]/20 uppercase">
          Multi-Wedding Project Manager
        </span>
      </div>

      {/* Tabs selector */}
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

      {/* Render active sub view */}
      <div className="mt-4">
        {activeTab === "registry" && (
          <WeddingProjectRegistry 
            onOpenMemoryBook={(projectId) => {
              setActiveTab("book");
            }} 
          />
        )}
        {activeTab === "overview" && <AdminDashboardOverview />}
        {activeTab === "entries" && <AdminGuestEntry />}
        {activeTab === "qr" && <AdminQrImageManager />}
        {activeTab === "settings" && <AdminAlertConfigs />}
        {activeTab === "book" && <AdminMemoryBook />}
        {activeTab === "led" && <LiveLedDisplay />}
        {activeTab === "reports" && <ReportsAndAudits />}
        {activeTab === "feedback" && <GuestFeedback />}
      </div>
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <AdminStateProvider>
      <AdminDashboardContent />
    </AdminStateProvider>
  );
}
