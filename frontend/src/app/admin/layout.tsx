"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  ShieldAlert, 
  Users, 
  Layers, 
  BarChart, 
  Sliders, 
  Heart,
  LogOut
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { label: "Admin Dashboard", icon: <ShieldAlert className="h-4.5 w-4.5" />, path: "/admin/dashboard" },
    { label: "User Management", icon: <Users className="h-4.5 w-4.5" />, path: "/admin/users" },
    { label: "Project Registry", icon: <Layers className="h-4.5 w-4.5" />, path: "/admin/projects" },
    { label: "System Analytics", icon: <BarChart className="h-4.5 w-4.5" />, path: "/admin/analytics" },
    { label: "System Settings", icon: <Sliders className="h-4.5 w-4.5" />, path: "/admin/settings" },
  ];

  const handleLogout = () => {
    // Delete session token cookie
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen bg-[#07030e] text-purple-100 font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-black/60 border-r border-red-500/20 flex flex-col justify-between shrink-0 p-6 no-print">
        <div className="space-y-8">
          <div className="flex items-center space-x-2.5">
            <Heart className="h-5 w-5 text-red-500 fill-red-500" />
            <span className="font-serif-lux text-lg font-bold tracking-widest text-gold-gradient">
              MOYI ADMIN
            </span>
          </div>

          <div className="space-y-1.5">
            <span className="text-[9px] uppercase font-bold text-red-400/40 tracking-widest block mb-2 px-3">
              Control Panel
            </span>
            {menuItems.map((item) => {
              const active = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active 
                      ? "bg-red-950/40 border border-red-500/30 text-red-300" 
                      : "text-purple-300/40 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-all border-0 bg-transparent text-left cursor-pointer"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Exit Dashboard</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto min-h-screen">
        {children}
      </main>

    </div>
  );
}
