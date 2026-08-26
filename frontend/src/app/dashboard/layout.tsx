"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, 
  UserCheck, 
  Tv, 
  Settings, 
  BookOpen, 
  BarChart3, 
  Heart,
  MessageSquare,
  Sparkles,
  LogOut,
  Database
} from "lucide-react";

const BACKEND_URL = "http://localhost:5000";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [initStatus, setInitStatus] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(false);

  const menuItems = [
    { label: "Overview", icon: <LayoutDashboard className="h-4.5 w-4.5" />, path: "/dashboard" },
    { label: "Guest Entry", icon: <UserCheck className="h-4.5 w-4.5" />, path: "/dashboard/entries" },
    { label: "Live Cast LED", icon: <Tv className="h-4.5 w-4.5" />, path: "/dashboard/led" },
    { label: "Memory Book", icon: <BookOpen className="h-4.5 w-4.5" />, path: "/dashboard/book" },
    { label: "Reports & Audits", icon: <BarChart3 className="h-4.5 w-4.5" />, path: "/dashboard/reports" },
    { label: "Guest Reviews", icon: <MessageSquare className="h-4.5 w-4.5" />, path: "/dashboard/feedback" },
    { label: "Settings", icon: <Settings className="h-4.5 w-4.5" />, path: "/dashboard/settings" },
  ];

  const handleInitDB = async () => {
    setIsInitializing(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/database/init`, { method: "POST" });
      const data = await res.json();
      setInitStatus("Database seeded successfully!");
      setTimeout(() => setInitStatus(null), 3000);
      router.refresh();
    } catch (err) {
      setInitStatus("Failed to seed database.");
      setTimeout(() => setInitStatus(null), 3000);
    } finally {
      setIsInitializing(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#07030e] text-purple-100 font-sans">
      
      {/* Sidebar navigation */}
      <aside className="w-64 bg-black/40 border-r border-white/5 flex flex-col justify-between shrink-0 p-6 no-print">
        <div className="space-y-8">
          <div className="flex items-center space-x-2.5">
            <Heart className="h-5 w-5 text-[#d4af37] fill-[#d4af37]" />
            <span className="font-serif-lux text-lg font-bold tracking-widest text-gold-gradient">
              SMART MOYI
            </span>
          </div>

          <div className="space-y-1.5">
            <span className="text-[9px] uppercase font-bold text-purple-300/40 tracking-widest block mb-2 px-3">
              Management Menu
            </span>
            {menuItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active 
                      ? "bg-purple-950/60 border border-[#d4af37]/30 text-[#f7e7b4]" 
                      : "text-purple-300/50 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleInitDB}
            disabled={isInitializing}
            className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl border border-[#d4af37]/35 bg-purple-950/20 hover:bg-[#d4af37]/10 transition-all text-[10px] font-bold text-[#f7e7b4] cursor-pointer"
          >
            <Database className="h-3.5 w-3.5" />
            <span>{isInitializing ? "Seeding..." : "Init Database Seed"}</span>
          </button>
          
          {initStatus && (
            <p className="text-[10px] text-center text-emerald-400 font-semibold">{initStatus}</p>
          )}

          <hr className="border-white/5" />

          <Link
            href="/"
            className="flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-all"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Log Out</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto min-h-screen">
        {children}
      </main>

    </div>
  );
}
