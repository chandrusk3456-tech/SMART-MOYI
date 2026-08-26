import React, { useEffect, useState } from "react";
import { 
  LayoutDashboard, 
  UserPlus, 
  Settings2, 
  Tv2, 
  BookOpen, 
  BarChart3, 
  Menu, 
  X,
  Heart,
  Calendar,
  MapPin,
  RefreshCw
} from "lucide-react";

type LayoutProps = {
  children: React.ReactNode;
  currentPath: string;
  navigate: (path: string) => void;
};

const BACKEND_URL = "http://localhost:5000";

export default function DashboardLayout({ children, currentPath, navigate }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [weddingInfo, setWeddingInfo] = useState<{ bride: string; groom: string; venue: string; date: string } | null>(null);

  // Auto initialize database
  useEffect(() => {
    async function initDB() {
      try {
        const initRes = await fetch(`${BACKEND_URL}/api/init`);
        await initRes.json();
        
        const detailsRes = await fetch(`${BACKEND_URL}/api/contributions`);
        const detailsData = await detailsRes.json();
        if (detailsData.contributions) {
          setWeddingInfo({
            bride: "Priya",
            groom: "Chandru",
            venue: "Royal Mahal, Madurai",
            date: "25 Jul 2026",
          });
        }
      } catch (err) {
        console.error("Error connecting to backend database:", err);
      } finally {
        setIsInitializing(false);
      }
    }
    initDB();
  }, []);

  const navLinks = [
    { href: "/dashboard", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
    { href: "/dashboard/entries", label: "Guest Entries", icon: <UserPlus className="h-4 w-4" /> },
    { href: "/dashboard/notifications", label: "Notification Settings", icon: <Settings2 className="h-4 w-4" /> },
    { href: "/dashboard/live", label: "Live LED Cast", icon: <Tv2 className="h-4 w-4" />, external: true },
    { href: "/dashboard/memory-book", label: "Memory Book", icon: <BookOpen className="h-4 w-4" /> },
    { href: "/dashboard/reports", label: "Reports & Audits", icon: <BarChart3 className="h-4 w-4" /> },
  ];

  const handleLinkClick = (href: string, external?: boolean) => {
    setMobileMenuOpen(false);
    if (external) {
      window.open(`#${href}`, "_blank");
    } else {
      navigate(href);
    }
  };

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-[#090514] flex flex-col justify-center items-center text-purple-200">
        <div className="flex flex-col items-center space-y-4">
          <RefreshCw className="h-10 w-10 animate-spin text-[#d4af37]" />
          <p className="font-serif-lux text-xl font-medium tracking-wide">SMART MOYI</p>
          <p className="text-xs text-purple-300/40 font-light">Connecting to backend services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090514] flex flex-col md:flex-row text-foreground">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-[#0f0822]/90 border-r border-[#d4af37]/10 shrink-0 p-6">
        <div className="flex flex-col items-start mb-10">
          <button onClick={() => navigate("/")} className="font-serif-lux text-2xl font-bold tracking-widest text-gold-gradient text-left">
            SMART MOYI
          </button>
          <span className="text-[10px] text-purple-300/40 uppercase tracking-widest mt-1">SaaS Workspace</span>
        </div>

        {weddingInfo && (
          <div className="glass-card p-4 border-[#d4af37]/20 mb-8 flex flex-col items-center text-center">
            <div className="flex items-center space-x-2 text-[#d4af37] font-semibold text-sm mb-1.5">
              <span>{weddingInfo.bride}</span>
              <Heart className="h-3.5 w-3.5 fill-[#d4af37] text-[#d4af37] animate-pulse" />
              <span>{weddingInfo.groom}</span>
            </div>
            <div className="flex flex-col space-y-0.5 text-[10px] text-purple-300/50">
              <span className="flex items-center justify-center gap-1">
                <Calendar className="h-3 w-3" />
                {weddingInfo.date}
              </span>
              <span className="flex items-center justify-center gap-1">
                <MapPin className="h-3 w-3" />
                {weddingInfo.venue}
              </span>
            </div>
          </div>
        )}

        <nav className="flex-1 space-y-2">
          {navLinks.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <button
                key={link.href}
                onClick={() => handleLinkClick(link.href, link.external)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 text-left cursor-pointer ${
                  isActive
                    ? "bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#f7e7b4]"
                    : "text-purple-300/70 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-white/5">
          <button 
            onClick={() => navigate("/")}
            className="text-xs text-purple-300/40 hover:text-white transition-colors cursor-pointer"
          >
            &larr; Exit to Landing Page
          </button>
        </div>
      </aside>

      {/* Mobile Topbar */}
      <header className="md:hidden flex items-center justify-between bg-[#0f0822] border-b border-[#d4af37]/10 p-4 sticky top-0 z-30">
        <button onClick={() => navigate("/")} className="font-serif-lux text-xl font-bold tracking-widest text-gold-gradient text-left">
          SMART MOYI
        </button>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-1.5 rounded-lg bg-purple-950 border border-white/10"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-20 bg-black/90 backdrop-blur-md pt-20 px-6 md:hidden flex flex-col space-y-4">
          {navLinks.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <button
                key={link.href}
                onClick={() => handleLinkClick(link.href, link.external)}
                className={`w-full flex items-center space-x-3 px-4 py-4 rounded-xl text-base transition-all text-left cursor-pointer ${
                  isActive
                    ? "bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#f7e7b4]"
                    : "text-purple-300/70 hover:bg-white/5"
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            );
          })}
          <hr className="border-white/5 my-4" />
          <button 
            onClick={() => { setMobileMenuOpen(false); navigate("/"); }}
            className="text-sm text-purple-300/40 hover:text-white pt-4 text-left"
          >
            &larr; Exit to Landing Page
          </button>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
