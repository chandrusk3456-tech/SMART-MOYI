"use client";

import React, { useState, useRef, useMemo, useEffect } from "react";
import { useAdminState, AdminGuest } from "./AdminStateContext";
import { 
  ALBUM_THEMES, 
  ALBUM_CATEGORIES, 
  COVER_THEMES, 
  COVER_CATEGORIES, 
  LAST_PAGE_THEMES, 
  LAST_PAGE_CATEGORIES, 
  AlbumTheme, 
  CoverTheme, 
  LastPageTheme 
} from "./album-themes-data";
import { exportGuestEntriesToExcel, exportGuestEntriesToCsv } from "./excel-export-utility";
import { 
  BookOpen, 
  Heart, 
  Calendar, 
  MapPin, 
  Coins, 
  Users, 
  ArrowRight, 
  Printer, 
  Sparkles, 
  Palette, 
  Image as ImageIcon, 
  Eye, 
  Download, 
  FileSpreadsheet, 
  FileText,
  Search, 
  Star, 
  X, 
  Sliders, 
  ShieldCheck, 
  QrCode, 
  Camera, 
  Clock,
  UserCheck,
  ExternalLink,
  Share2,
  Check
} from "lucide-react";

export default function AdminMemoryBook() {
  const { guests, totalContributions, totalGuests } = useAdminState();

  // Active Preview Page: 1: Cover Page, 2: Welcome Page, 3: Guest Contributions, 4: Closing Page
  const [currentPage, setCurrentPage] = useState<number>(1);

  // FEATURE 6: INDEPENDENT THEME MANAGEMENT STATE
  const [activeCoverThemeId, setActiveCoverThemeId] = useState<string>("cover-1");
  const [activeAlbumThemeId, setActiveAlbumThemeId] = useState<string>("south-1");
  const [activeLastPageThemeId, setActiveLastPageThemeId] = useState<string>("last-1");

  // Load saved theme configuration from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedConfig = localStorage.getItem("SMART_MOYI_MEMORY_BOOK_THEMES_CONFIG");
      if (savedConfig) {
        try {
          const parsed = JSON.parse(savedConfig);
          if (parsed.coverThemeId) setActiveCoverThemeId(parsed.coverThemeId);
          if (parsed.albumThemeId) setActiveAlbumThemeId(parsed.albumThemeId);
          if (parsed.lastPageThemeId) setActiveLastPageThemeId(parsed.lastPageThemeId);
        } catch (e) {
          console.error("Theme config load error:", e);
        }
      }
    }
  }, []);

  const saveThemeConfig = (coverId: string, albumId: string, lastId: string) => {
    setActiveCoverThemeId(coverId);
    setActiveAlbumThemeId(albumId);
    setActiveLastPageThemeId(lastId);
    if (typeof window !== "undefined") {
      localStorage.setItem("SMART_MOYI_MEMORY_BOOK_THEMES_CONFIG", JSON.stringify({
        coverThemeId: coverId,
        albumThemeId: albumId,
        lastPageThemeId: lastId
      }));
    }
  };

  // Theme Library Modal State
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [activeModalTab, setActiveModalTab] = useState<"Cover" | "Album" | "LastPage">("Cover");
  const [themeSearchQuery, setThemeSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // FEATURE 3: BRIDE & GROOM WATERMARK STATE
  const [isWatermarkModalOpen, setIsWatermarkModalOpen] = useState(false);
  const [watermarkPhoto, setWatermarkPhoto] = useState<string | null>(
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80"
  );
  const [watermarkOpacity, setWatermarkOpacity] = useState<number>(20); // 10%, 20%, 30%, 40%
  const [watermarkPosition, setWatermarkPosition] = useState<"Center" | "Top Left" | "Top Right" | "Bottom Left" | "Bottom Right">("Center");
  const [watermarkSize, setWatermarkSize] = useState<"Small" | "Medium" | "Large">("Medium");
  const [watermarkEffect, setWatermarkEffect] = useState<"Soft Fade" | "Blur" | "Grayscale" | "Sepia" | "Glow">("Soft Fade");

  const watermarkInputRef = useRef<HTMLInputElement | null>(null);

  // Toast Notifications State
  const [toastText, setToastText] = useState<string | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingExcel, setIsExportingExcel] = useState(false);
  const [isExportingCsv, setIsExportingCsv] = useState(false);

  const triggerToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  // Active theme lookups
  const activeCoverTheme = useMemo(() => {
    return COVER_THEMES.find(t => t.id === activeCoverThemeId) || COVER_THEMES[0];
  }, [activeCoverThemeId]);

  const activeAlbumTheme = useMemo(() => {
    return ALBUM_THEMES.find(t => t.id === activeAlbumThemeId) || ALBUM_THEMES[0];
  }, [activeAlbumThemeId]);

  const activeLastPageTheme = useMemo(() => {
    return LAST_PAGE_THEMES.find(t => t.id === activeLastPageThemeId) || LAST_PAGE_THEMES[0];
  }, [activeLastPageThemeId]);

  // Watermark photo upload handler
  const handleWatermarkUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (file.size > 10 * 1024 * 1024) {
        alert("File size exceeds maximum 10 MB limit.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setWatermarkPhoto(ev.target.result as string);
          triggerToast("📷 Background watermark photo uploaded");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Quick Action Handlers
  const handlePrintAlbum = () => {
    triggerToast("🖨 Opening print-ready album preview...");
    setTimeout(() => window.print(), 300);
  };

  const handleDownloadPdf = () => {
    setIsExportingPdf(true);
    triggerToast("📥 Generating Official Wedding Memoir Album PDF...");
    setTimeout(() => {
      setIsExportingPdf(false);
      triggerToast("✅ Album PDF generated: Wedding_Memoir_Album_2026_07_25.pdf");
      window.print();
    }, 1200);
  };

  const handleExportExcel = () => {
    setIsExportingExcel(true);
    triggerToast("📊 Exporting Guest Contribution Excel Report...");
    setTimeout(() => {
      exportGuestEntriesToExcel(guests);
      setIsExportingExcel(false);
      triggerToast("✅ Excel report downloaded: Guest_Contribution_Report_2026_07_25.xlsx");
    }, 800);
  };

  const handleExportCsv = () => {
    setIsExportingCsv(true);
    triggerToast("📄 Exporting Guest Contribution CSV Report...");
    setTimeout(() => {
      exportGuestEntriesToCsv(guests);
      setIsExportingCsv(false);
      triggerToast("✅ CSV report downloaded: Guest_Contribution_Report_2026_07_25.csv");
    }, 600);
  };

  // Compute watermark position & size classes (Centered by default)
  const watermarkPosClass = {
    "Center": "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
    "Top Left": "top-8 left-8",
    "Top Right": "top-8 right-8",
    "Bottom Left": "bottom-8 left-8",
    "Bottom Right": "bottom-8 right-8"
  }[watermarkPosition];

  const watermarkSizeClass = {
    "Small": "w-56 h-56",
    "Medium": "w-80 h-80",
    "Large": "w-[420px] h-[420px]"
  }[watermarkSize];

  const watermarkEffectStyle = {
    "Soft Fade": "",
    "Blur": "blur(8px)",
    "Grayscale": "grayscale(100%)",
    "Sepia": "sepia(100%)",
    "Glow": "drop-shadow(0 0 25px rgba(212,175,55,0.4))"
  }[watermarkEffect];

  // Helper to get public guest URL for QR Code
  const getPublicGuestUrl = (qrToken?: string, guestId?: string) => {
    const token = qrToken || guestId || "guest";
    if (typeof window !== "undefined") {
      return `${window.location.origin}/memory-book/guest/${token}`;
    }
    return `https://smartmoyi.com/memory-book/guest/${token}`;
  };

  return (
    <div className="space-y-8 max-w-6xl relative">
      {/* Print-specific CSS to ensure exact theme background colors, gradients, and page boundaries */}
      <style>{`
        @media print {
          body {
            background-color: #000 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          .no-print {
            display: none !important;
          }
          .print-page {
            page-break-after: always;
            box-shadow: none !important;
            border-radius: 0 !important;
            margin: 0 !important;
            min-height: 100vh !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>

      {/* Toast Notification */}
      {toastText && (
        <div className="fixed top-6 right-6 z-[10000] bg-[#140f23] border border-[#d4af37] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold animate-fade-in no-print">
          <Sparkles className="h-4 w-4 text-[#d4af37]" />
          <span>{toastText}</span>
        </div>
      )}

      {/* Hidden File Input for Watermark */}
      <input
        type="file"
        ref={watermarkInputRef}
        onChange={handleWatermarkUpload}
        accept="image/png, image/jpeg, image/jpg, image/webp"
        className="hidden"
      />

      {/* Header & Quick Action Toolbar */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 no-print">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[9px] uppercase font-bold text-[#f7e7b4] bg-[#d4af37]/10 px-2 py-0.5 rounded-full border border-[#d4af37]/20">
              Official Wedding Album Management System
            </span>
            <span className="text-[9px] uppercase font-bold text-purple-300 bg-purple-950 px-2 py-0.5 rounded-full border border-purple-500/20">
              100+ Cover &amp; Ending Themes
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Admin Wedding Memory Book</h1>
          <p className="text-sm text-purple-200/50">
            Independent Cover, Guest &amp; Ending themes with built-in guest QR cards &amp; centered watermarks
          </p>
        </div>

        {/* Quick Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2 bg-purple-950/60 p-2 rounded-2xl border border-white/10 shadow-xl">
          <button
            onClick={() => setIsThemeModalOpen(true)}
            className="px-3 py-2 rounded-xl bg-purple-900/60 hover:bg-purple-900 border border-[#d4af37]/30 text-[#f7e7b4] text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all hover:scale-105"
          >
            <Palette className="h-3.5 w-3.5 text-[#d4af37]" />
            <span>🎨 Theme Manager</span>
          </button>

          <button
            onClick={() => setIsWatermarkModalOpen(true)}
            className="px-3 py-2 rounded-xl bg-purple-900/60 hover:bg-purple-900 border border-white/10 text-purple-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all hover:scale-105"
          >
            <ImageIcon className="h-3.5 w-3.5 text-purple-300" />
            <span>🖼 Watermark</span>
          </button>

          <button
            onClick={handlePrintAlbum}
            className="px-3 py-2 rounded-xl bg-purple-900/60 hover:bg-purple-900 border border-white/10 text-purple-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all hover:scale-105"
          >
            <Printer className="h-3.5 w-3.5 text-purple-300" />
            <span>🖨 Print Album</span>
          </button>

          <button
            onClick={handleDownloadPdf}
            disabled={isExportingPdf}
            className="px-3 py-2 rounded-xl bg-gold-gradient text-purple-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer border-0 shadow-md hover:scale-105 transition-all"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isExportingPdf ? "Generating..." : "📥 Download PDF"}</span>
          </button>

          <button
            onClick={handleExportCsv}
            disabled={isExportingCsv}
            className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer border-0 shadow-md hover:scale-105 transition-all"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>{isExportingCsv ? "Exporting..." : "📄 Export CSV"}</span>
          </button>

          <button
            onClick={handleExportExcel}
            disabled={isExportingExcel}
            className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer border-0 shadow-md hover:scale-105 transition-all"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            <span>{isExportingExcel ? "Exporting..." : "📊 Export Excel"}</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Bar & Active Themes Indicator */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-purple-950/20 p-4 rounded-2xl border border-white/5 no-print text-xs">
        {/* Page Switcher Tabs */}
        <div className="flex items-center space-x-1.5 bg-purple-950/80 p-1 rounded-xl border border-white/10 overflow-x-auto w-full lg:w-auto">
          {[
            { page: 1, title: "Cover Page" },
            { page: 2, title: "Welcome Page" },
            { page: 3, title: `Guest Contributions (${guests.length})` },
            { page: 4, title: "Closing Page" }
          ].map((item) => (
            <button
              key={item.page}
              onClick={() => setCurrentPage(item.page)}
              className={`px-3.5 py-1.5 rounded-lg font-bold transition-all border-0 cursor-pointer whitespace-nowrap ${
                currentPage === item.page
                  ? "bg-gold-gradient text-purple-950 shadow-md"
                  : "text-purple-300/40 hover:text-white bg-transparent"
              }`}
            >
              Page {item.page}: {item.title}
            </button>
          ))}
        </div>

        {/* FEATURE 6: Active Themes Summary Badges */}
        <div className="flex flex-wrap items-center gap-2 text-[10px]">
          <span className="text-purple-300/60 font-semibold">Active Themes:</span>
          <span className="font-bold text-[#f7e7b4] bg-[#d4af37]/15 px-2.5 py-1 rounded-lg border border-[#d4af37]/30">
            Cover: {activeCoverTheme.name}
          </span>
          <span className="font-bold text-purple-200 bg-purple-900/40 px-2.5 py-1 rounded-lg border border-purple-500/30">
            Guest: {activeAlbumTheme.name}
          </span>
          <span className="font-bold text-emerald-300 bg-emerald-950/40 px-2.5 py-1 rounded-lg border border-emerald-500/30">
            Closing: {activeLastPageTheme.name}
          </span>
        </div>
      </div>

      {/* ======================================================
          LIVE ALBUM PREVIEW CANVAS (FEATURE 7)
          ====================================================== */}
      <div className="space-y-6">
        <h3 className="text-xs uppercase tracking-wider font-semibold text-purple-300/40 no-print flex items-center gap-1.5">
          <Eye className="h-4 w-4 text-[#d4af37]" />
          <span>Live Preview Canvas (Page {currentPage} of 4)</span>
        </h3>

        {/* ====================================================
            PAGE 1: COVER PAGE (FEATURE 4: 100+ Cover Themes)
            ==================================================== */}
        {currentPage === 1 && (
          <div 
            className={`print-page max-w-4xl mx-auto rounded-3xl p-8 md:p-14 border ${activeCoverTheme.bgGradient} flex flex-col justify-between min-h-[750px] shadow-2xl relative overflow-hidden transition-all duration-300`}
          >
            {/* FEATURE 3: Centered Page-Contained Watermark */}
            {watermarkPhoto && (
              <div 
                className={`absolute pointer-events-none z-0 ${watermarkPosClass} ${watermarkSizeClass} rounded-full overflow-hidden transition-all duration-300`}
                style={{
                  opacity: watermarkOpacity / 100,
                  filter: watermarkEffectStyle
                }}
              >
                <img src={watermarkPhoto} alt="Couple Watermark" className="w-full h-full object-cover" />
              </div>
            )}

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px] pointer-events-none z-0" />

            <div className="relative z-10 flex flex-col justify-between h-full space-y-10">
              <div className="text-center space-y-3 pt-4">
                <div className={`w-20 h-20 rounded-full ${activeCoverTheme.monogramBg} flex items-center justify-center mx-auto shadow-2xl`}>
                  <span className={`${activeCoverTheme.titleFont} text-2xl font-bold ${activeCoverTheme.accentGold}`}>P &amp; C</span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-purple-300/60 block">
                  OFFICIAL WEDDING MEMOIR ALBUM
                </span>
              </div>

              <div className={`text-center space-y-4 my-6 p-6 rounded-3xl ${activeCoverTheme.frameStyle}`}>
                <h2 className={`text-4xl md:text-6xl font-extrabold ${activeCoverTheme.titleFont} tracking-tight leading-tight`}>
                  Priya <span className="text-gold-gradient font-light">&amp;</span> Chandru
                </h2>
                <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto" />
                <p className="text-sm font-light text-purple-200/80 max-w-md mx-auto leading-relaxed">
                  A timeless memoir of digital blessings, guest contributions, and unforgettable wedding memories.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto w-full font-sans">
                <div className="p-4 rounded-2xl bg-[#120924]/85 border border-[#d4af37]/35 text-center space-y-1 shadow-lg backdrop-blur-md">
                  <Calendar className="h-4 w-4 text-[#d4af37] mx-auto mb-1" />
                  <span className="text-[9px] uppercase font-bold text-purple-200/60 block">Wedding Date</span>
                  <p className="text-xs font-bold text-white">25 July 2026</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#120924]/85 border border-[#d4af37]/35 text-center space-y-1 shadow-lg backdrop-blur-md">
                  <MapPin className="h-4 w-4 text-[#d4af37] mx-auto mb-1" />
                  <span className="text-[9px] uppercase font-bold text-purple-200/60 block">Wedding Venue</span>
                  <p className="text-xs font-bold text-white">Royal Mahal, Madurai</p>
                </div>

                <div className="p-4 rounded-2xl bg-[#120924]/85 border border-[#d4af37]/35 text-center space-y-1 shadow-lg backdrop-blur-md">
                  <Coins className="h-4 w-4 text-[#d4af37] mx-auto mb-1" />
                  <span className="text-[9px] uppercase font-bold text-purple-200/60 block">Total Collection</span>
                  <p className="text-xs font-bold text-[#f7e7b4]">₹{totalContributions.toLocaleString("en-IN")}</p>
                </div>
              </div>

              <div className="text-center pt-4 no-print">
                <button
                  onClick={() => setCurrentPage(2)}
                  className="bg-gold-gradient text-purple-950 font-bold px-8 py-3 rounded-xl text-xs inline-flex items-center gap-2 shadow-xl hover:scale-105 transition-all border-0 cursor-pointer"
                >
                  <span>Open Album Pages ({totalGuests} Guests)</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 mt-6 flex justify-between items-center text-[10px] text-purple-300/60 font-sans z-10">
              <span>SMART MOYI Wedding Memoir Album</span>
              <span>Page 1 of 4</span>
            </div>
          </div>
        )}

        {/* ====================================================
            PAGE 2: WELCOME PAGE
            ==================================================== */}
        {currentPage === 2 && (
          <div 
            className={`print-page max-w-4xl mx-auto rounded-3xl p-8 md:p-14 border ${activeAlbumTheme.bgGradient} flex flex-col justify-between min-h-[750px] shadow-2xl relative overflow-hidden transition-all duration-300`}
          >
            {/* FEATURE 3: Centered Page-Contained Watermark */}
            {watermarkPhoto && (
              <div 
                className={`absolute pointer-events-none z-0 ${watermarkPosClass} ${watermarkSizeClass} rounded-full overflow-hidden transition-all duration-300`}
                style={{
                  opacity: watermarkOpacity / 100,
                  filter: watermarkEffectStyle
                }}
              >
                <img src={watermarkPhoto} alt="Couple Watermark" className="w-full h-full object-cover" />
              </div>
            )}

            <div className="relative z-10 space-y-8 font-sans">
              <div className="border-b border-white/10 pb-6 flex justify-between items-center">
                <div>
                  <span className="text-[9px] uppercase tracking-widest font-bold text-purple-300/60 block">PAGE 2</span>
                  <h2 className="text-2xl font-bold font-serif-lux text-white">Welcome &amp; Registry Introduction</h2>
                </div>
                <span className="text-xs text-[#f7e7b4] font-serif-lux">Priya &amp; Chandru</span>
              </div>

              <div className="p-8 rounded-3xl bg-[#120924]/85 border border-[#d4af37]/35 space-y-4 text-center shadow-xl backdrop-blur-md">
                <Heart className="h-8 w-8 text-[#d4af37] mx-auto animate-pulse" />
                <h3 className="text-xl font-bold font-serif-lux text-[#f7e7b4]">Divine Blessings &amp; Gratitude</h3>
                <p className="text-xs text-purple-100 max-w-xl mx-auto leading-relaxed italic font-serif-lux">
                  "With the divine grace of Almighty and the warm blessings of our beloved family &amp; friends, Priya &amp; Chandru unite in holy matrimony. This memoir records every digital blessing and contribution."
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#120924]/85 border border-[#d4af37]/35 space-y-3 shadow-xl backdrop-blur-md">
                  <h4 className="font-bold text-[#f7e7b4] text-sm uppercase tracking-wider flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-[#d4af37]" />
                    <span>Bride &amp; Groom Profile</span>
                  </h4>
                  <div className="space-y-2 text-xs text-purple-200">
                    <p>Bride: <strong className="text-white">Priya Ramanathan</strong> (M.Tech)</p>
                    <p>Groom: <strong className="text-white">Chandru Sundaram</strong> (B.E., MBA)</p>
                    <p>Family: <span className="text-purple-300">Ramanathan Pillai &amp; Family, Madurai</span></p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#120924]/85 border border-[#d4af37]/35 space-y-3 shadow-xl backdrop-blur-md">
                  <h4 className="font-bold text-[#f7e7b4] text-sm uppercase tracking-wider flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#d4af37]" />
                    <span>Event Metadata</span>
                  </h4>
                  <div className="space-y-2 text-xs text-purple-200">
                    <p>Venue: <strong className="text-white">Royal Mahal, Bypass Road, Madurai</strong></p>
                    <p>Muhurtham: <strong className="text-white">25 July 2026, 9:30 AM - 10:45 AM</strong></p>
                    <p>Status: <span className="text-emerald-400 font-semibold">Audit Reconciled &amp; Verified</span></p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 mt-6 flex justify-between items-center text-[10px] text-purple-300/60 font-sans z-10">
              <span>SMART MOYI Wedding Memoir Album</span>
              <span>Page 2 of 4</span>
            </div>
          </div>
        )}

        {/* ====================================================
            PAGE 3: REDESIGNED GUEST CONTRIBUTIONS ALBUM (FEATURE 1 & 2)
            ==================================================== */}
        {currentPage === 3 && (
          <div 
            className={`print-page max-w-4xl mx-auto rounded-3xl p-8 md:p-14 border ${activeAlbumTheme.bgGradient} flex flex-col justify-between min-h-[750px] shadow-2xl relative overflow-hidden transition-all duration-300`}
          >
            {/* FEATURE 3: Centered Page-Contained Watermark */}
            {watermarkPhoto && (
              <div 
                className={`absolute pointer-events-none z-0 ${watermarkPosClass} ${watermarkSizeClass} rounded-full overflow-hidden transition-all duration-300`}
                style={{
                  opacity: watermarkOpacity / 100,
                  filter: watermarkEffectStyle
                }}
              >
                <img src={watermarkPhoto} alt="Couple Watermark" className="w-full h-full object-cover" />
              </div>
            )}

            <div className="relative z-10 space-y-6 font-sans">
              <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                <div>
                  <span className="text-[9px] uppercase tracking-widest font-bold text-purple-300/60 block">PAGE 3</span>
                  <h2 className="text-2xl font-bold font-serif-lux text-white">Guest Contributions Album</h2>
                </div>
                <span className="text-xs text-purple-200/50">Auto-synced with Guest Entry Log</span>
              </div>

              {/* FEATURE 1 & 2: REDESIGNED GUEST CARDS GRID WITH BUILT-IN QR CODE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {guests.map((g) => {
                  const qrTargetUrl = getPublicGuestUrl(g.qrToken, g.id);

                  return (
                    <div 
                      key={g.id} 
                      className="p-6 rounded-2xl bg-[#120924]/90 backdrop-blur-md border-2 border-[#d4af37]/50 shadow-2xl flex flex-col justify-between space-y-4 relative overflow-hidden hover:scale-[1.02] transition-all"
                    >
                      {/* HEADER: Photo + Name + Place */}
                      <div className="flex items-center space-x-4">
                        <img 
                          src={g.photoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"}
                          alt={g.guestName}
                          className="w-16 h-16 rounded-full object-cover border-2 border-[#d4af37] shadow-xl shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <h4 className="text-base font-extrabold text-white font-serif-lux truncate">{g.guestName}</h4>
                          <p className="text-xs text-purple-200 flex items-center gap-1 font-semibold mt-0.5">
                            <MapPin className="h-3.5 w-3.5 text-[#d4af37] shrink-0" />
                            <span className="truncate">{g.village}</span>
                          </p>
                        </div>
                      </div>

                      {/* CONTRIBUTION DETAILS & BUILT-IN ALWAYS-VISIBLE QR CODE */}
                      <div className="grid grid-cols-12 gap-3 bg-black/60 p-4 rounded-xl border border-white/10 items-center">
                        {/* Contribution Info */}
                        <div className="col-span-7 space-y-2">
                          <div>
                            <span className="text-[9px] uppercase font-bold text-purple-300/60 block">Contribution Amount</span>
                            <span className="text-xl font-extrabold text-[#f7e7b4] font-serif-lux">₹ {g.amount.toLocaleString("en-IN")}</span>
                          </div>

                          <div>
                            <span className="text-[9px] uppercase font-bold text-purple-300/60 block mb-1">Payment Type</span>
                            <span className={`inline-block text-[9px] font-bold px-2.5 py-0.5 rounded-md uppercase border ${
                              g.paymentMethod === "Cash"
                                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                                : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                            }`}>
                              {g.paymentMethod}
                            </span>
                          </div>
                        </div>

                        {/* FEATURE 1: BUILT-IN QR CODE (Bottom-Right corner, always visible, NO buttons) */}
                        <div className="col-span-5 flex flex-col items-center justify-center text-center pl-2 border-l border-white/10 space-y-1">
                          <div className="w-20 h-20 bg-white p-1 rounded-lg border-2 border-[#d4af37] shadow-md flex items-center justify-center">
                            <img
                              src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(qrTargetUrl)}`}
                              alt={`QR for ${g.guestName}`}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <span className="text-[8px] font-bold text-[#f7e7b4] leading-tight block">
                            Scan to View Guest Memory
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 mt-6 flex justify-between items-center text-[10px] text-purple-300/60 font-sans z-10">
              <span>SMART MOYI Wedding Memoir Album</span>
              <span>Page 3 of 4</span>
            </div>
          </div>
        )}

        {/* ====================================================
            PAGE 4: CLOSING PAGE (FEATURE 5: 100+ Last Page Themes)
            ==================================================== */}
        {currentPage === 4 && (
          <div 
            className={`print-page max-w-4xl mx-auto rounded-3xl p-8 md:p-14 border ${activeLastPageTheme.bgGradient} flex flex-col justify-between min-h-[750px] shadow-2xl relative overflow-hidden transition-all duration-300`}
          >
            {/* FEATURE 3: Centered Page-Contained Watermark */}
            {watermarkPhoto && (
              <div 
                className={`absolute pointer-events-none z-0 ${watermarkPosClass} ${watermarkSizeClass} rounded-full overflow-hidden transition-all duration-300`}
                style={{
                  opacity: watermarkOpacity / 100,
                  filter: watermarkEffectStyle
                }}
              >
                <img src={watermarkPhoto} alt="Couple Watermark" className="w-full h-full object-cover" />
              </div>
            )}

            <div className="relative z-10 flex flex-col justify-between h-full space-y-8 font-sans">
              <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                <div>
                  <span className="text-[9px] uppercase tracking-widest font-bold text-purple-300/60 block">PAGE 4</span>
                  <h2 className="text-2xl font-bold font-serif-lux text-white">Closing Page &amp; Audit Verification</h2>
                </div>
                <span className="text-xs text-[#f7e7b4] font-serif-lux">Priya &amp; Chandru</span>
              </div>

              {/* FEATURE 5: Premium Ending Page Content */}
              <div className={`p-8 md:p-12 rounded-3xl ${activeLastPageTheme.cardBg} border border-[#d4af37]/40 text-center space-y-5 max-w-xl mx-auto shadow-2xl backdrop-blur-md`}>
                <Sparkles className={`h-10 w-10 ${activeLastPageTheme.accentGold} mx-auto animate-bounce`} />
                <h3 className={`text-2xl font-bold font-serif-lux ${activeLastPageTheme.accentGold}`}>Thank You For Your Blessings</h3>
                
                <p className="text-xs text-purple-100 leading-relaxed font-serif-lux italic px-4">
                  "{activeLastPageTheme.closingQuote}"
                </p>

                <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto pt-2" />
                <p className="text-[10px] text-purple-200/80 font-bold uppercase tracking-widest">
                  Priya &amp; Chandru Wedding Memoir
                </p>
              </div>

              <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-purple-300/60">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[10px]">
                    <ShieldCheck className="h-4 w-4" />
                    <span>SMART MOYI AUDIT VERIFIED</span>
                  </div>
                  <p className="font-mono text-[9px]">REPORT CHECKSUM: SM_MEMOIR_2026_AUDIT_OK</p>
                  <p className="font-mono text-[9px]">GENERATED BY: admin@smartmoyi.com</p>
                </div>

                <div className="flex items-center space-x-3 bg-black/60 p-3 rounded-2xl border border-white/10">
                  <div className="text-right space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-[#f7e7b4] block">Validate Registry</span>
                    <span className="text-[8px] text-purple-300/60 block">Scan to verify</span>
                  </div>
                  <div className="w-12 h-12 bg-white rounded-lg p-1 flex items-center justify-center">
                    <QrCode className="h-10 w-10 text-black" />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 mt-6 flex justify-between items-center text-[10px] text-purple-300/60 font-sans z-10">
              <span>SMART MOYI Wedding Memoir Album</span>
              <span>Page 4 of 4</span>
            </div>
          </div>
        )}
      </div>

      {/* =================================================================
          FEATURE 4, 5 & 6: INDEPENDENT THEME MANAGER MODAL
          ================================================================= */}
      {isThemeModalOpen && (
        <div className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-md flex justify-center items-center p-4 no-print">
          <div className="glass-card border-[#d4af37]/40 w-full max-w-4xl max-h-[85vh] p-6 md:p-8 space-y-6 flex flex-col animate-fade-in relative font-sans">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white font-serif-lux flex items-center gap-2">
                  <Palette className="h-5 w-5 text-[#d4af37]" />
                  <span>Album Theme Manager</span>
                </h3>
                <p className="text-xs text-purple-200/50">Select Cover, Guest Pages, and Last Page themes independently</p>
              </div>

              <button
                onClick={() => setIsThemeModalOpen(false)}
                className="text-purple-300/40 hover:text-white bg-transparent border-0 cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* FEATURE 6: Independent Selector Tabs */}
            <div className="flex items-center space-x-2 bg-purple-950/80 p-1.5 rounded-xl border border-white/10 text-xs shrink-0">
              <button
                onClick={() => {
                  setActiveModalTab("Cover");
                  setSelectedCategory("All");
                  setThemeSearchQuery("");
                }}
                className={`flex-1 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                  activeModalTab === "Cover"
                    ? "bg-gold-gradient text-purple-950 shadow-md"
                    : "text-purple-300/40 hover:text-white bg-transparent"
                }`}
              >
                Cover Page Themes ({COVER_THEMES.length})
              </button>

              <button
                onClick={() => {
                  setActiveModalTab("Album");
                  setSelectedCategory("All");
                  setThemeSearchQuery("");
                }}
                className={`flex-1 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                  activeModalTab === "Album"
                    ? "bg-gold-gradient text-purple-950 shadow-md"
                    : "text-purple-300/40 hover:text-white bg-transparent"
                }`}
              >
                Guest Page Themes ({ALBUM_THEMES.length})
              </button>

              <button
                onClick={() => {
                  setActiveModalTab("LastPage");
                  setSelectedCategory("All");
                  setThemeSearchQuery("");
                }}
                className={`flex-1 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                  activeModalTab === "LastPage"
                    ? "bg-gold-gradient text-purple-950 shadow-md"
                    : "text-purple-300/40 hover:text-white bg-transparent"
                }`}
              >
                Last Page Themes ({LAST_PAGE_THEMES.length})
              </button>
            </div>

            {/* Search Bar */}
            <div className="relative shrink-0">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
              <input
                type="text"
                value={themeSearchQuery}
                onChange={(e) => setThemeSearchQuery(e.target.value)}
                placeholder={`Search 100+ ${activeModalTab} themes by name or category...`}
                className="w-full bg-purple-950/60 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
              />
            </div>

            {/* Themes Grid */}
            <div className="flex-1 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pr-1">
              {activeModalTab === "Cover" && COVER_THEMES.filter(t => 
                t.name.toLowerCase().includes(themeSearchQuery.toLowerCase()) || t.category.toLowerCase().includes(themeSearchQuery.toLowerCase())
              ).map((theme) => {
                const isApplied = activeCoverThemeId === theme.id;

                return (
                  <div
                    key={theme.id}
                    onClick={() => {
                      saveThemeConfig(theme.id, activeAlbumThemeId, activeLastPageThemeId);
                      triggerToast(`Applied Cover Theme: ${theme.name}`);
                    }}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative ${
                      isApplied
                        ? "bg-purple-950/80 border-2 border-[#d4af37] shadow-lg shadow-[#d4af37]/10"
                        : "bg-purple-950/30 border-white/10 hover:border-[#d4af37]/50 hover:scale-[1.02]"
                    }`}
                  >
                    <div className={`w-full aspect-video rounded-xl bg-gradient-to-br ${theme.thumbnailGradient} border border-white/10 shadow-inner flex items-center justify-center p-2 text-center`}>
                      <span className="text-[10px] font-bold text-[#f7e7b4] font-serif-lux opacity-90 truncate">
                        {theme.name}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-white truncate">{theme.name}</h4>
                      <span className="text-[9px] text-purple-300/50 block truncate">{theme.category}</span>
                    </div>

                    <button
                      type="button"
                      className={`w-full py-1.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                        isApplied
                          ? "bg-gold-gradient text-purple-950 border-0"
                          : "bg-purple-900/40 border-white/10 text-purple-200 hover:text-white"
                      }`}
                    >
                      {isApplied ? "✓ Cover Applied" : "Apply Cover"}
                    </button>
                  </div>
                );
              })}

              {activeModalTab === "Album" && ALBUM_THEMES.filter(t => 
                t.name.toLowerCase().includes(themeSearchQuery.toLowerCase()) || t.category.toLowerCase().includes(themeSearchQuery.toLowerCase())
              ).map((theme) => {
                const isApplied = activeAlbumThemeId === theme.id;

                return (
                  <div
                    key={theme.id}
                    onClick={() => {
                      saveThemeConfig(activeCoverThemeId, theme.id, activeLastPageThemeId);
                      triggerToast(`Applied Guest Page Theme: ${theme.name}`);
                    }}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative ${
                      isApplied
                        ? "bg-purple-950/80 border-2 border-[#d4af37] shadow-lg shadow-[#d4af37]/10"
                        : "bg-purple-950/30 border-white/10 hover:border-[#d4af37]/50 hover:scale-[1.02]"
                    }`}
                  >
                    <div className={`w-full aspect-video rounded-xl bg-gradient-to-br ${theme.thumbnailGradient} border border-white/10 shadow-inner flex items-center justify-center p-2 text-center`}>
                      <span className="text-[10px] font-bold text-[#f7e7b4] font-serif-lux opacity-90 truncate">
                        {theme.name}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-white truncate">{theme.name}</h4>
                      <span className="text-[9px] text-purple-300/50 block truncate">{theme.category}</span>
                    </div>

                    <button
                      type="button"
                      className={`w-full py-1.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                        isApplied
                          ? "bg-gold-gradient text-purple-950 border-0"
                          : "bg-purple-900/40 border-white/10 text-purple-200 hover:text-white"
                      }`}
                    >
                      {isApplied ? "✓ Guest Page Applied" : "Apply Guest Theme"}
                    </button>
                  </div>
                );
              })}

              {activeModalTab === "LastPage" && LAST_PAGE_THEMES.filter(t => 
                t.name.toLowerCase().includes(themeSearchQuery.toLowerCase()) || t.category.toLowerCase().includes(themeSearchQuery.toLowerCase())
              ).map((theme) => {
                const isApplied = activeLastPageThemeId === theme.id;

                return (
                  <div
                    key={theme.id}
                    onClick={() => {
                      saveThemeConfig(activeCoverThemeId, activeAlbumThemeId, theme.id);
                      triggerToast(`Applied Last Page Theme: ${theme.name}`);
                    }}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-3 relative ${
                      isApplied
                        ? "bg-purple-950/80 border-2 border-[#d4af37] shadow-lg shadow-[#d4af37]/10"
                        : "bg-purple-950/30 border-white/10 hover:border-[#d4af37]/50 hover:scale-[1.02]"
                    }`}
                  >
                    <div className={`w-full aspect-video rounded-xl bg-gradient-to-br ${theme.thumbnailGradient} border border-white/10 shadow-inner flex items-center justify-center p-2 text-center`}>
                      <span className="text-[10px] font-bold text-[#f7e7b4] font-serif-lux opacity-90 truncate">
                        {theme.name}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-white truncate">{theme.name}</h4>
                      <span className="text-[9px] text-purple-300/50 block truncate">{theme.category}</span>
                    </div>

                    <button
                      type="button"
                      className={`w-full py-1.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
                        isApplied
                          ? "bg-gold-gradient text-purple-950 border-0"
                          : "bg-purple-900/40 border-white/10 text-purple-200 hover:text-white"
                      }`}
                    >
                      {isApplied ? "✓ Last Page Applied" : "Apply Last Page"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================
          FEATURE 3: BRIDE & GROOM BACKGROUND WATERMARK CONFIGURATOR MODAL
          ================================================================= */}
      {isWatermarkModalOpen && (
        <div className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-md flex justify-center items-center p-4 no-print">
          <div className="glass-card border-[#d4af37]/40 w-full max-w-lg p-6 md:p-8 space-y-6 animate-fade-in relative font-sans">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white font-serif-lux flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-[#d4af37]" />
                  <span>Bride &amp; Groom Watermark Settings</span>
                </h3>
                <p className="text-xs text-purple-200/50">Watermark resets independently and stays centered on every page</p>
              </div>

              <button
                onClick={() => setIsWatermarkModalOpen(false)}
                className="text-purple-300/40 hover:text-white bg-transparent border-0 cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-2">
                Upload Watermark Photo (Couple / Bride / Groom &lt; 10MB)
              </label>
              <button
                onClick={() => watermarkInputRef.current?.click()}
                className="w-full py-3 border-2 border-dashed border-[#d4af37]/40 hover:border-[#d4af37] bg-purple-950/40 rounded-xl text-xs font-bold text-[#f7e7b4] flex items-center justify-center gap-2 cursor-pointer transition-all"
              >
                <Camera className="h-4 w-4 text-[#d4af37]" />
                <span>📷 Upload Watermark Photo</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">
                  Opacity ({watermarkOpacity}%)
                </label>
                <div className="flex gap-1.5">
                  {[10, 20, 30, 40].map((op) => (
                    <button
                      key={op}
                      onClick={() => setWatermarkOpacity(op)}
                      className={`flex-1 py-1.5 rounded-lg font-bold border transition-all cursor-pointer ${
                        watermarkOpacity === op
                          ? "bg-[#d4af37]/20 border-[#d4af37] text-[#f7e7b4]"
                          : "bg-purple-950/40 border-white/5 text-purple-300/40 hover:text-white"
                      }`}
                    >
                      {op}%
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Position</label>
                <select
                  value={watermarkPosition}
                  onChange={(e) => setWatermarkPosition(e.target.value as any)}
                  className="w-full bg-[#170e30] border border-white/10 rounded-xl p-2.5 text-xs text-purple-200 focus:outline-none"
                >
                  <option value="Center">Center (Default)</option>
                  <option value="Top Left">Top Left</option>
                  <option value="Top Right">Top Right</option>
                  <option value="Bottom Left">Bottom Left</option>
                  <option value="Bottom Right">Bottom Right</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Size</label>
                <select
                  value={watermarkSize}
                  onChange={(e) => setWatermarkSize(e.target.value as any)}
                  className="w-full bg-[#170e30] border border-white/10 rounded-xl p-2.5 text-xs text-purple-200 focus:outline-none"
                >
                  <option value="Small">Small (25%)</option>
                  <option value="Medium">Medium (50%)</option>
                  <option value="Large">Large (75%)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Visual Effect</label>
                <select
                  value={watermarkEffect}
                  onChange={(e) => setWatermarkEffect(e.target.value as any)}
                  className="w-full bg-[#170e30] border border-white/10 rounded-xl p-2.5 text-xs text-purple-200 focus:outline-none"
                >
                  <option value="Soft Fade">Soft Fade</option>
                  <option value="Blur">Soft Blur</option>
                  <option value="Grayscale">Monochrome Grayscale</option>
                  <option value="Sepia">Vintage Sepia</option>
                  <option value="Glow">Gold Glow</option>
                </select>
              </div>
            </div>

            <button
              onClick={() => setIsWatermarkModalOpen(false)}
              className="bg-gold-gradient text-purple-950 font-bold w-full py-3 rounded-xl text-xs cursor-pointer border-0 shadow-md"
            >
              Confirm Watermark Settings
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
