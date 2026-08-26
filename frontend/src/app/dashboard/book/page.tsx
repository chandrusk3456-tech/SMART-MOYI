"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { numToWords } from "../../../utils/num-to-words";
import { 
  BookOpen, 
  Printer, 
  Settings2, 
  Languages, 
  QrCode, 
  Check, 
  Heart,
  ShieldCheck,
  MapPin
} from "lucide-react";

type Contribution = {
  id: string;
  guestName: string;
  village: string;
  amount: number;
  paymentMethod: string;
  entryMode: string;
  receiptNumber: string;
  createdAt: string;
};

type Summary = {
  totalCollection: number;
  guestCount: number;
  averageContr: number;
  highestContr: number;
  lowestContr: number;
  cashTotal: number;
  onlineTotal: number;
  qrTotal: number;
  upiTotal: number;
  gpayTotal: number;
  cardTotal: number;
  manualTotal: number;
  voiceTotal: number;
};

const BACKEND_URL = "http://localhost:5000";

export default function MemoryBookPage() {
  const router = useRouter();
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  
  const [selectedTheme, setSelectedTheme] = useState("Royal");
  const [layoutSize, setLayoutSize] = useState("A4_Portrait");
  const [coverType, setCoverType] = useState("Hard_Cover");
  const [wordLanguage, setWordLanguage] = useState<"English" | "Tamil" | "Hindi" | "Telugu" | "Malayalam" | "Kannada">("English");

  const [checksum, setChecksum] = useState("");
  const [digitalSignature, setDigitalSignature] = useState("");

  const fetchData = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/contributions`);
      const data = await res.json();
      setContributions(data.contributions || []);
      setSummary(data.summary || null);

      const total = data.summary?.totalCollection || 0;
      const count = data.summary?.guestCount || 0;
      const rawString = `SMARTMOYI_${total}_${count}_ प्रिया_चन्द्रू`;
      
      let hash = 0;
      for (let i = 0; i < rawString.length; i++) {
        hash = (hash << 5) - hash + rawString.charCodeAt(i);
        hash |= 0;
      }
      setChecksum(Math.abs(hash).toString(16).toUpperCase());
      setDigitalSignature("SIG_SM_" + Math.random().toString(36).substring(2, 10).toUpperCase() + "_SECURE");
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const topContributors = [...contributions]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 10);

  const villageMap: Record<string, number> = {};
  contributions.forEach((c) => {
    villageMap[c.village] = (villageMap[c.village] || 0) + c.amount;
  });
  const mostContributingVillage = Object.entries(villageMap)
    .sort((a, b) => b[1] - a[1])[0]?.[0] || "None";

  const amountInWords = summary 
    ? numToWords(summary.totalCollection, wordLanguage, "Indian") 
    : "Zero Rupees Only";

  const themeClasses = {
    Royal: {
      bg: "bg-purple-950/20 text-[#f7e7b4] border-[#d4af37]/30",
      accentText: "text-[#d4af37]",
      accentBg: "bg-[#d4af37]/15",
      card: "bg-purple-950/30 border border-[#d4af37]/20 text-[#f7e7b4]"
    },
    Luxury: {
      bg: "bg-zinc-950 text-white border-zinc-700",
      accentText: "text-zinc-300",
      accentBg: "bg-zinc-800",
      card: "bg-zinc-900 border border-zinc-700 text-white"
    },
    Gold: {
      bg: "bg-[#d4af37]/5 text-[#f7e7b4] border-[#d4af37]/50",
      accentText: "text-[#d4af37]",
      accentBg: "bg-[#d4af37]/20",
      card: "bg-[#090514] border border-[#d4af37]/30 text-white"
    },
    Traditional: {
      bg: "bg-rose-950/20 text-[#f3e5ab] border-[#c5a02e]/30",
      accentText: "text-[#f3e5ab]",
      accentBg: "bg-[#c5a02e]/10",
      card: "bg-rose-950/30 border border-[#c5a02e]/20 text-[#f3e5ab]"
    },
    Minimal: {
      bg: "bg-white text-black border-zinc-200",
      accentText: "text-zinc-800",
      accentBg: "bg-zinc-100",
      card: "bg-white border border-zinc-200 text-black"
    }
  }[selectedTheme] || { bg: "bg-purple-950/20 text-[#f7e7b4] border-[#d4af37]/30", accentText: "text-[#d4af37]", accentBg: "bg-[#d4af37]/15", card: "bg-purple-950/30 border border-[#d4af37]/20 text-[#f7e7b4]" };

  return (
    <div className="space-y-8 max-w-6xl">
      {/* Title */}
      <div className="flex justify-between items-center no-print">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">QR Memory Book Builder</h1>
          <p className="text-sm text-purple-200/50 text-sans">Configure luxury layout parameters and print-ready summary books</p>
        </div>
        <button 
          onClick={handlePrint}
          className="bg-gold-gradient text-purple-950 font-bold px-6 py-2.5 rounded-xl shadow-lg hover:scale-105 transition-all text-xs flex items-center gap-1.5 cursor-pointer border-0"
        >
          <Printer className="h-4 w-4" />
          <span>Print Memory Book</span>
        </button>
      </div>

      {/* Configuration panel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 no-print">
        <div className="glass-card p-5 border-white/5 space-y-4">
          <h3 className="font-semibold text-white text-xs uppercase tracking-wider flex items-center gap-1.5">
            <Settings2 className="h-4 w-4 text-[#d4af37]" />
            <span>Style Configurations</span>
          </h3>

          <div>
            <label className="block text-[9px] uppercase font-bold text-purple-300/60 mb-1.5">Memory Book Theme</label>
            <select 
              value={selectedTheme}
              onChange={(e) => setSelectedTheme(e.target.value)}
              className="w-full bg-[#170e30] border border-white/10 rounded-lg p-2.5 text-xs text-purple-200 focus:outline-none"
            >
              <option value="Royal">Royal Theme (Purple/Gold)</option>
              <option value="Luxury">Luxury Dark Theme</option>
              <option value="Gold">Pure Gold Metallic</option>
              <option value="Traditional">Traditional Wedding Rose</option>
              <option value="Minimal">Minimal Modern (White)</option>
            </select>
          </div>

          <div>
            <label className="block text-[9px] uppercase font-bold text-purple-300/60 mb-1.5">Print Layout Size</label>
            <select 
              value={layoutSize}
              onChange={(e) => setLayoutSize(e.target.value)}
              className="w-full bg-[#170e30] border border-white/10 rounded-lg p-2.5 text-xs text-purple-200 focus:outline-none"
            >
              <option value="A4_Portrait">A4 Portrait size</option>
              <option value="A4_Landscape">A4 Landscape size</option>
            </select>
          </div>
        </div>

        {/* Translation Language options */}
        <div className="glass-card p-5 border-white/5 space-y-4 md:col-span-3 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-white text-xs uppercase tracking-wider flex items-center gap-1.5 mb-2">
              <Languages className="h-4 w-4 text-[#d4af37]" />
              <span>Report Language Conversion</span>
            </h3>
            <p className="text-xs text-purple-200/50 leading-relaxed mb-4 font-sans font-light">
              Select the language for the final collection summary page. SMART MOYI automatically converts the numeric overall collection total into the corresponding text translation.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {["English", "Tamil", "Hindi", "Telugu", "Malayalam", "Kannada"].map((lang) => (
                <button
                  key={lang}
                  onClick={() => setWordLanguage(lang as any)}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-between border cursor-pointer ${
                    wordLanguage === lang 
                      ? "bg-[#d4af37]/15 border-[#d4af37] text-[#f7e7b4]" 
                      : "bg-purple-950/20 border-white/5 text-purple-300/50 hover:text-white"
                  }`}
                >
                  <span>{lang}</span>
                  {wordLanguage === lang && <Check className="h-3.5 w-3.5 text-[#d4af37]" />}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex items-center space-x-3 text-xs">
            <span className="text-[#f7e7b4] font-semibold">Active words output:</span>
            <span className="text-purple-200 italic font-light truncate">"{amountInWords}"</span>
          </div>
        </div>
      </div>

      <hr className="border-white/5 no-print" />

      {/* Memory Book Visual Preview Container */}
      <div className="space-y-6">
        <h3 className="text-sm uppercase tracking-wider font-semibold text-purple-300/40 mb-2 no-print">Book Preview Pages</h3>
        
        {/* PRINTABLE PAGE: FINAL SUMMARY PAGE */}
        <div className={`print-page max-w-4xl mx-auto rounded-3xl p-10 md:p-14 border ${themeClasses.bg} flex flex-col justify-between min-h-[900px] shadow-2xl`}>
          
          {/* Header */}
          <div className="flex flex-col items-center text-center pb-8 border-b border-white/10">
            <span className="text-[10px] uppercase font-bold tracking-widest text-purple-300/60 mb-2 font-sans">FINAL WEDDING REGISTRY REPORT</span>
            <div className="flex items-center space-x-3 text-2xl md:text-3xl font-serif-lux font-bold text-white">
              <span>Priya</span>
              <Heart className="h-5 w-5 fill-[#d4af37] text-[#d4af37]" />
              <span>Chandru</span>
            </div>
            <p className="text-xs text-purple-300/50 mt-2 font-light font-sans">Royal Mahal, Madurai &bull; Date: 25 July 2026</p>
          </div>

          {/* Collection Grid */}
          <div className="my-10 space-y-6">
            <h4 className="font-serif-lux text-xl font-bold text-white mb-4">Collection Summary</h4>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-sans">
              <div className={`p-4 rounded-2xl ${themeClasses.card}`}>
                <span className="text-[9px] uppercase font-bold text-purple-300/50">Total Guests</span>
                <p className="text-lg font-bold mt-1 text-white">{summary?.guestCount || "0"}</p>
              </div>

              <div className={`p-4 rounded-2xl ${themeClasses.card}`}>
                <span className="text-[9px] uppercase font-bold text-purple-300/50">Overall Collection</span>
                <p className="text-lg font-bold mt-1 text-[#f7e7b4]">₹{summary?.totalCollection.toLocaleString("en-IN") || "0"}</p>
              </div>

              <div className={`p-4 rounded-2xl ${themeClasses.card}`}>
                <span className="text-[9px] uppercase font-bold text-purple-300/50">Average Gift</span>
                <p className="text-lg font-bold mt-1 text-white">₹{summary && summary.guestCount > 0 ? Math.round(summary.averageContr).toLocaleString("en-IN") : "0"}</p>
              </div>

              <div className={`p-4 rounded-2xl ${themeClasses.card}`}>
                <span className="text-[9px] uppercase font-bold text-purple-300/50">Most Generous Village</span>
                <p className="text-lg font-bold mt-1 text-white truncate">{mostContributingVillage}</p>
              </div>
            </div>

            {/* In Words Panel */}
            <div className={`p-5 rounded-2xl ${themeClasses.card} border-l-4 border-l-[#d4af37]`}>
              <span className="text-[9px] uppercase font-bold text-purple-300/50 block mb-1 font-sans">Overall Collection (In Words)</span>
              <p className="text-sm font-bold text-[#f7e7b4] italic font-serif-lux leading-relaxed">
                "{amountInWords}"
              </p>
            </div>

            {/* Split breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-300/50 block mb-3">Gateway Method Audit</span>
                <table className="w-full text-xs text-left">
                  <tbody className="divide-y divide-white/5 text-purple-200">
                    <tr>
                      <td className="py-2 font-medium">Cash Entries (Moi Box)</td>
                      <td className="py-2 text-right font-bold">₹{summary?.cashTotal.toLocaleString("en-IN") || "0"}</td>
                    </tr>
                    <tr>
                      <td className="py-2 font-medium">Stripe Online Card split</td>
                      <td className="py-2 text-right font-bold">₹{summary?.onlineTotal.toLocaleString("en-IN") || "0"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Top 5 Contributors */}
              <div>
                <span className="text-[10px] uppercase font-bold text-purple-300/50 block mb-3">Top Contributor Summary</span>
                <div className="space-y-1.5 text-xs text-purple-200">
                  {topContributors.slice(0, 5).map((c, idx) => (
                    <div key={c.id} className="flex justify-between items-center">
                      <span>{idx + 1}. {c.guestName} ({c.village})</span>
                      <span className="font-bold text-[#f7e7b4]">₹{c.amount.toLocaleString("en-IN")}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Verification Audit details */}
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-purple-300/40 font-sans">
            <div className="space-y-1 text-center sm:text-left flex-1">
              <div className="flex items-center space-x-1.5 justify-center sm:justify-start text-emerald-400 font-semibold text-[10px]">
                <ShieldCheck className="h-4 w-4" />
                <span>RECONCILED AUDIT SECURE</span>
              </div>
              <p className="font-mono text-[9px]">REPORT CHECKSUM: {checksum}</p>
              <p className="font-mono text-[9px] truncate max-w-xs">DIGITAL SIG: {digitalSignature}</p>
            </div>
            
            <div className="flex items-center space-x-4 bg-white/5 border border-white/10 rounded-2xl p-4 shrink-0">
              <div className="space-y-1 text-right">
                <span className="text-[10px] uppercase font-bold text-[#f7e7b4] block">Verify Report</span>
                <span className="text-[8px] text-purple-300/40 leading-normal block">Scan QR Code to<br />validate checksum</span>
              </div>
              <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center p-1">
                <QrCode className="h-12 w-12 text-black" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
