"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Heart, Coins, Trophy, MapPin, Sparkles, Maximize } from "lucide-react";

type Contribution = {
  id: string;
  guestName: string;
  village: string;
  amount: number;
  paymentMethod: string;
  createdAt: string;
};

type Summary = {
  totalCollection: number;
  guestCount: number;
  highestContr: number;
};

const BACKEND_URL = "http://localhost:5000";

export default function LiveLedDisplayPage() {
  const router = useRouter();
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [recentFlash, setRecentFlash] = useState<Contribution | null>(null);

  const fetchData = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/contributions`);
      const data = await res.json();
      setContributions(data.contributions || []);
      setSummary(data.summary || null);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();

    const sse = new EventSource(`${BACKEND_URL}/api/real-time`);

    sse.addEventListener("contribution_new", (event: MessageEvent) => {
      const data = JSON.parse(event.data);
      setContributions(prev => [data.contribution, ...prev]);
      setSummary(data.summary);
      setRecentFlash(data.contribution);
      setTimeout(() => {
        setRecentFlash(null);
      }, 5000);
    });

    return () => {
      sse.close();
    };
  }, []);

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(err);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const topContributors = [...contributions]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  const villageMap: Record<string, number> = {};
  contributions.forEach((c) => {
    villageMap[c.village] = (villageMap[c.village] || 0) + c.amount;
  });
  const topVillages = Object.entries(villageMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#07030e] text-white flex flex-col justify-between overflow-hidden relative font-sans select-none">
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#8b5cf6]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <header className="border-b border-[#d4af37]/15 bg-black/40 px-8 py-5 flex justify-between items-center z-10">
        <div className="flex items-center space-x-3">
          <span className="font-serif-lux text-2xl font-bold tracking-widest text-gold-gradient">
            SMART MOYI
          </span>
          <span className="text-[10px] bg-red-600 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest animate-pulse">
            LIVE BROADCAST
          </span>
        </div>

        <div className="flex items-center space-x-3 text-lg font-serif-lux font-semibold text-purple-200">
          <span>Priya</span>
          <Heart className="h-4.5 w-4.5 fill-[#d4af37] text-[#d4af37]" />
          <span>Chandru</span>
        </div>

        <div className="flex gap-2 items-center">
          <button 
            onClick={() => router.push("/dashboard")}
            className="px-4 py-1.5 rounded-lg text-xs font-bold border border-white/10 hover:bg-white/5 cursor-pointer text-purple-200"
          >
            Back
          </button>
          <button 
            onClick={handleFullscreen}
            className="p-2 rounded-xl bg-purple-950/40 border border-white/10 hover:bg-purple-950 transition-all text-purple-300 cursor-pointer"
          >
            <Maximize className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Board */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 max-w-7xl mx-auto w-full items-stretch z-10">
        <div className="flex flex-col space-y-6 justify-between lg:col-span-1">
          <div className="glass-card p-6 border-[#d4af37]/35 bg-[#0f0822]/80 text-center flex flex-col justify-center items-center flex-1">
            <Coins className="h-10 w-10 text-[#d4af37] mb-3 animate-bounce" />
            <span className="text-xs text-purple-300/60 uppercase tracking-widest font-semibold mb-1">Total Moi Collected</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gold-gradient tracking-tight">
              ₹{summary?.totalCollection.toLocaleString("en-IN") || "0"}
            </h2>
            <div className="mt-4 flex gap-4 text-xs text-purple-200/70 pt-4 border-t border-white/5 w-full justify-center">
              <div>
                <span className="text-purple-300/40 block">GUESTS</span>
                <span className="font-bold text-white text-base">{summary?.guestCount || "0"}</span>
              </div>
              <div className="border-l border-white/10" />
              <div>
                <span className="text-purple-300/40 block">HIGHEST</span>
                <span className="font-bold text-[#f7e7b4] text-base">₹{summary?.highestContr.toLocaleString("en-IN") || "0"}</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 border-white/5 bg-[#0f0822]/40 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 mb-4 text-[#d4af37]">
                <Trophy className="h-5 w-5" />
                <h3 className="font-serif-lux text-lg font-bold text-white">Top Contributors</h3>
              </div>
              <div className="space-y-3">
                {topContributors.map((c, i) => (
                  <div key={c.id} className="flex justify-between items-center p-2 rounded-xl bg-purple-950/20 border border-white/5 text-xs">
                    <div className="flex items-center space-x-2.5">
                      <span className="w-5 h-5 flex items-center justify-center bg-[#d4af37]/20 border border-[#d4af37]/30 text-[#f7e7b4] rounded-full text-[10px] font-bold">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-white">{c.guestName}</p>
                        <p className="text-[9px] text-purple-300/50">{c.village}</p>
                      </div>
                    </div>
                    <span className="font-bold text-[#f7e7b4]">₹{c.amount.toLocaleString("en-IN")}</span>
                  </div>
                ))}
                {topContributors.length === 0 && (
                  <p className="text-center py-6 text-purple-300/30 text-xs">No entries recorded yet.</p>
                )}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 text-xs">
              <span className="text-[10px] text-purple-300/40 uppercase tracking-widest block mb-2">Most Generous Villages</span>
              <div className="flex flex-wrap gap-2">
                {topVillages.map(([v, amt], i) => (
                  <span key={i} className="px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span>{v}</span>
                    <span className="font-bold text-white">₹{amt.toLocaleString("en-IN")}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 border-white/5 lg:col-span-2 flex flex-col justify-between items-stretch">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-serif-lux text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-[#d4af37]" />
              <span>Blessing Stream</span>
            </h3>
            <span className="text-[9px] text-purple-300/40 uppercase tracking-widest font-sans">Auto-Scrolling Feed</span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 max-h-[500px] pr-2 scrollbar-none">
            {recentFlash && (
              <div className="p-6 rounded-2xl bg-gradient-to-r from-[#d4af37]/20 to-purple-950 border-2 border-[#d4af37] text-white flex items-center justify-between animate-bounce">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-[#d4af37]/20 rounded-full border border-[#d4af37] text-[#f7e7b4]">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] text-[#f7e7b4] uppercase font-bold tracking-widest font-sans">Just Received</span>
                    <h4 className="text-2xl font-bold font-serif-lux">{recentFlash.guestName}</h4>
                    <p className="text-xs text-purple-200/70 font-sans">From: {recentFlash.village}</p>
                  </div>
                </div>
                <div className="text-right">
                  <h3 className="text-3xl font-extrabold text-[#f7e7b4] font-sans">₹{recentFlash.amount.toLocaleString("en-IN")}</h3>
                  <span className="text-[10px] text-purple-300/50 uppercase font-sans">Blessings logged</span>
                </div>
              </div>
            )}

            {contributions.map((c) => (
              <div key={c.id} className="flex justify-between items-center p-4 rounded-xl bg-purple-950/20 border border-white/5 hover:border-purple-500/30 transition-all text-sm font-sans">
                <div className="flex items-center space-x-3.5">
                  <div className="w-10 h-10 bg-purple-500/10 rounded-full flex items-center justify-center text-purple-300 border border-purple-500/15">
                    <Heart className="h-4.5 w-4.5 fill-purple-300 text-purple-300" />
                  </div>
                  <div>
                    <p className="font-bold text-white text-base">{c.guestName}</p>
                    <p className="text-xs text-purple-200/50 flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {c.village}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-[#f7e7b4]">₹{c.amount.toLocaleString("en-IN")}</span>
                  <p className="text-[9px] text-purple-300/40 uppercase">Reconciled via {c.paymentMethod}</p>
                </div>
              </div>
            ))}

            {contributions.length === 0 && (
              <p className="text-center py-20 text-purple-300/20">Waiting for wedding contributions...</p>
            )}
          </div>
        </div>
      </div>

      {/* LED Footer */}
      <footer className="bg-black/80 border-t border-[#d4af37]/15 py-4 px-8 overflow-hidden z-10 whitespace-nowrap">
        <div className="animate-marquee font-serif-lux tracking-widest text-[#f7e7b4] text-xs">
          👑 Priya ❤️ Chandru Wedding Contribution Registry Campaign 👑 Thank you for your presence and digital blessings. Generously powered by SMART MOYI 👑 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 👑 Priya ❤️ Chandru Wedding Contribution Registry Campaign 👑 Thank you for your presence and digital blessings. Generously powered by SMART MOYI 👑
        </div>
      </footer>
    </div>
  );
}
