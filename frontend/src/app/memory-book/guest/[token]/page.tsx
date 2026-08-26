"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { 
  Heart, 
  Sparkles, 
  MapPin, 
  Coins, 
  Calendar, 
  Mic, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  ShieldCheck, 
  AlertCircle, 
  CheckCircle2
} from "lucide-react";

type GuestData = {
  id: string;
  guestName: string;
  village: string;
  amount: number;
  paymentMethod: string;
  transactionId: string;
  date: string;
  time: string;
  photoUrl?: string;
  voiceMessage?: string;
  voiceAudioUrl?: string;
  voiceDuration?: string;
  remarks?: string;
  qrToken?: string;
};

const SEED_CACHE: Record<string, GuestData> = {
  "gtoken_johndavid101": {
    id: "g-101",
    guestName: "John David",
    village: "Madurai",
    amount: 5000,
    paymentMethod: "QR Payment",
    transactionId: "UPI23498234",
    date: "25 July 2026",
    time: "5:42 PM",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    voiceMessage: "Wishing a joyous married life to Priya & Chandru!",
    voiceDuration: "00:12",
    qrToken: "gtoken_johndavid101"
  },
  "gtoken_meenakshi102": {
    id: "g-102",
    guestName: "Meenakshi Sundaram",
    village: "Karaikudi",
    amount: 10000,
    paymentMethod: "UPI Transfer",
    transactionId: "UPI99812455",
    date: "25 July 2026",
    time: "4:15 PM",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
    voiceMessage: "May God bless the couple with endless love & prosperity.",
    voiceDuration: "00:18",
    qrToken: "gtoken_meenakshi102"
  },
  "gtoken_shanmugam103": {
    id: "g-103",
    guestName: "Shanmugam Pillai",
    village: "Tirunelveli",
    amount: 2500,
    paymentMethod: "Cash",
    transactionId: "CASH_REF_103",
    date: "25 July 2026",
    time: "3:30 PM",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
    qrToken: "gtoken_shanmugam103"
  },
  "gtoken_ramanathan104": {
    id: "g-104",
    guestName: "Ramanathan Swamy",
    village: "Chennai",
    amount: 15000,
    paymentMethod: "QR Payment",
    transactionId: "UPI88712399",
    date: "25 July 2026",
    time: "2:10 PM",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80",
    voiceMessage: "May God bless Priya and Chandru with eternal happiness.",
    voiceDuration: "00:15",
    qrToken: "gtoken_ramanathan104"
  },
  "gtoken_arumugam105": {
    id: "g-105",
    guestName: "Dr. K. Arumugam",
    village: "Coimbatore",
    amount: 7500,
    paymentMethod: "Cash",
    transactionId: "CASH_REF_105",
    date: "25 July 2026",
    time: "1:45 PM",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
    qrToken: "gtoken_arumugam105"
  }
};

export default function PublicGuestProfilePage() {
  const params = useParams();
  const token = params?.token as string;

  const [guest, setGuest] = useState<GuestData | null>(null);
  const [loading, setLoading] = useState(true);

  // Audio Player State
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTimeStr, setCurrentTimeStr] = useState("00:00");
  const [isMuted, setIsMuted] = useState(false);

  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    // Try finding in localStorage cache
    let found: GuestData | undefined;
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("SMART_MOYI_GUESTS_CACHE");
      if (saved) {
        try {
          const list: GuestData[] = JSON.parse(saved);
          found = list.find(g => g.qrToken === token || g.id === token);
        } catch (e) {
          console.error("Cache read error:", e);
        }
      }
    }

    // Fallback to seed cache
    if (!found) {
      found = SEED_CACHE[token] || Object.values(SEED_CACHE).find(g => g.id === token);
    }

    setGuest(found || null);
    setLoading(false);
  }, [token]);

  const togglePlayAudio = () => {
    if (!guest?.voiceAudioUrl) {
      // Simulated audio effect
      setIsPlaying(!isPlaying);
      if (!isPlaying) {
        setProgress(0);
        const interval = setInterval(() => {
          setProgress(prev => {
            if (prev >= 100) {
              clearInterval(interval);
              setIsPlaying(false);
              return 0;
            }
            return prev + 10;
          });
        }, 300);
      }
      return;
    }

    if (!audioElementRef.current) {
      const audio = new Audio(guest.voiceAudioUrl);
      audioElementRef.current = audio;

      audio.ontimeupdate = () => {
        if (audio.duration) {
          const pct = (audio.currentTime / audio.duration) * 100;
          setProgress(pct);
          const mins = Math.floor(audio.currentTime / 60);
          const secs = Math.floor(audio.currentTime % 60);
          setCurrentTimeStr(`${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`);
        }
      };

      audio.onended = () => {
        setIsPlaying(false);
        setProgress(0);
      };
    }

    if (isPlaying) {
      audioElementRef.current.pause();
      setIsPlaying(false);
    } else {
      audioElementRef.current.play().catch(console.error);
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (audioElementRef.current) {
      audioElementRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07030e] flex justify-center items-center p-6 text-white font-sans">
        <div className="glass-card p-10 border-[#d4af37]/30 text-center space-y-4 animate-pulse">
          <div className="w-16 h-16 rounded-full bg-[#d4af37]/20 mx-auto" />
          <p className="text-sm font-serif-lux text-[#f7e7b4]">Loading Guest Profile...</p>
        </div>
      </div>
    );
  }

  if (!guest) {
    return (
      <div className="min-h-screen bg-[#07030e] flex justify-center items-center p-6 text-white font-sans">
        <div className="glass-card p-10 border-rose-500/30 text-center max-w-md space-y-4">
          <div className="w-14 h-14 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center text-rose-400 mx-auto">
            <AlertCircle className="h-7 w-7" />
          </div>
          <h2 className="text-xl font-bold font-serif-lux text-white">Guest record not found.</h2>
          <p className="text-xs text-purple-200/50">
            The QR Code token scanned is invalid or no longer active on the registry.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07030e] text-white flex flex-col justify-between p-4 md:p-8 font-sans relative overflow-hidden select-none">
      {/* Ambient background glow */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Header */}
      <header className="max-w-xl mx-auto w-full text-center space-y-2 pt-4 relative z-10">
        <div className="w-14 h-14 rounded-full bg-[#d4af37]/15 border-2 border-[#d4af37] flex items-center justify-center mx-auto shadow-xl">
          <span className="font-serif-lux text-lg font-bold text-[#f7e7b4]">P &amp; C</span>
        </div>
        <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-purple-300/60 block">
          OFFICIAL WEDDING REGISTRY MEMOIR
        </span>
        <h1 className="text-2xl font-bold font-serif-lux text-white">
          Priya <span className="text-gold-gradient font-light">&amp;</span> Chandru
        </h1>
      </header>

      {/* Main Guest Card */}
      <main className="max-w-xl mx-auto w-full my-6 relative z-10">
        <div className="glass-card border-[#d4af37]/40 p-6 md:p-8 rounded-3xl space-y-6 shadow-2xl bg-purple-950/40 backdrop-blur-xl">
          
          {/* Guest Photo & Name Header */}
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="relative">
              <img
                src={guest.photoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80"}
                alt={guest.guestName}
                className="w-24 h-24 rounded-full object-cover border-4 border-[#d4af37] shadow-2xl"
              />
              <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-1 shadow">
                <CheckCircle2 className="h-4 w-4" />
              </div>
            </div>

            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white font-serif-lux">{guest.guestName}</h2>
              <p className="text-xs text-purple-200/60 flex items-center justify-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[#d4af37]" />
                <span>{guest.village}</span>
              </p>
            </div>
          </div>

          {/* Contribution Details Box */}
          <div className="grid grid-cols-2 gap-4 bg-black/60 p-4 rounded-2xl border border-white/10 text-xs">
            <div>
              <span className="text-[9px] uppercase font-bold text-purple-300/50 block">Contribution Amount</span>
              <span className="text-xl font-extrabold text-[#f7e7b4] font-serif-lux">₹{guest.amount.toLocaleString("en-IN")}</span>
            </div>

            <div className="text-right">
              <span className="text-[9px] uppercase font-bold text-purple-300/50 block">Payment Type</span>
              <span className={`inline-block text-[10px] font-bold px-2.5 py-1 rounded-md uppercase border mt-1 ${
                guest.paymentMethod === "Cash"
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                  : "bg-amber-500/10 text-amber-300 border-amber-500/30"
              }`}>
                {guest.paymentMethod}
              </span>
            </div>

            <div className="col-span-2 border-t border-white/5 pt-2.5 flex justify-between items-center text-[10px] text-purple-300/40">
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {guest.date} at {guest.time}
              </span>
              <span className="font-mono">{guest.transactionId}</span>
            </div>
          </div>

          {/* Voice Message Playable Player */}
          {(guest.voiceAudioUrl || guest.voiceMessage) && (
            <div className="bg-purple-950/60 p-4 rounded-2xl border border-[#d4af37]/30 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Mic className="h-4 w-4 text-[#d4af37]" />
                  <span className="text-xs font-bold text-[#f7e7b4] font-serif-lux">Guest Voice Message</span>
                </div>
                <span className="text-xs font-mono text-purple-300">{currentTimeStr} / {guest.voiceDuration || "00:15"}</span>
              </div>

              {guest.voiceMessage && (
                <p className="text-xs text-purple-200/80 italic font-serif-lux bg-black/30 p-3 rounded-xl border border-white/5">
                  "{guest.voiceMessage}"
                </p>
              )}

              {/* Player Controls & Seek Bar */}
              <div className="flex items-center space-x-3 pt-1">
                <button
                  type="button"
                  onClick={togglePlayAudio}
                  className="w-10 h-10 rounded-full bg-gold-gradient text-purple-950 font-bold flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 transition-all border-0 shrink-0"
                >
                  {isPlaying ? <Pause className="h-4 w-4 fill-purple-950" /> : <Play className="h-4 w-4 fill-purple-950 ml-0.5" />}
                </button>

                {/* Progress Bar */}
                <div className="flex-1 h-2 bg-purple-950 rounded-full overflow-hidden border border-white/10 relative">
                  <div
                    className="h-full bg-gold-gradient transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={toggleMute}
                  className="text-purple-300 hover:text-white bg-transparent border-0 cursor-pointer p-1"
                >
                  {isMuted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}

          {/* Thank You Note */}
          <div className="text-center p-4 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/20 space-y-1">
            <Heart className="h-4 w-4 text-[#d4af37] mx-auto animate-pulse" />
            <p className="text-xs font-bold text-[#f7e7b4] font-serif-lux">Thank You For Your Blessings</p>
            <p className="text-[10px] text-purple-200/60 leading-relaxed font-light">
              Priya &amp; Chandru express sincere gratitude for your presence and digital contribution.
            </p>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-xl mx-auto w-full text-center space-y-1 pb-4 text-[10px] text-purple-300/40 relative z-10">
        <div className="flex items-center justify-center gap-1 text-emerald-400 font-semibold">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>SMART MOYI OFFICIAL REGISTRY</span>
        </div>
        <p>© 2026 Priya &amp; Chandru Wedding Memoir. Powered by SMART MOYI.</p>
      </footer>
    </div>
  );
}
