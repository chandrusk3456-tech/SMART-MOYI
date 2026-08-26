"use client";

import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  Home, 
  User, 
  FolderHeart, 
  Heart,
  LogOut
} from "lucide-react";

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { label: "User Home", icon: <Home className="h-4.5 w-4.5" />, path: "/user/home" },
    { label: "Wedding Projects", icon: <FolderHeart className="h-4.5 w-4.5" />, path: "/user/projects" },
    { label: "My Profile", icon: <User className="h-4.5 w-4.5" />, path: "/user/profile" },
  ];

  const handleLogout = () => {
    // Delete session cookie and redirect to login
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    router.push("/login");
  };

  if (pathname === "/user/home") {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen bg-[#07030e] text-purple-100 font-sans">
      
      {/* Sidebar */}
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
              User Portal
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

        <div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition-all border-0 bg-transparent text-left cursor-pointer"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 p-8 overflow-y-auto min-h-screen">
        {children}
      </main>

    </div>
  );
}
