"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Heart, 
  Mail, 
  Lock, 
  User, 
  AlertTriangle,
  ArrowRight
} from "lucide-react";

const BACKEND_URL = "http://localhost:5000";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Signup registration failed");
      }

      // Save cookie and redirect to user home
      document.cookie = `auth-token=${data.token}; path=/; max-age=86400; SameSite=Lax`;
      router.push("/user/home");
    } catch (err: any) {
      setErrorMessage(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-stretch font-sans bg-[#07030e] text-white">
      
      {/* Split banner */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-purple-950/60 to-black p-16 flex-col justify-between relative overflow-hidden border-r border-white/5">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-[#8b5cf6]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="flex items-center space-x-2.5 z-10">
          <Heart className="h-6 w-6 text-[#d4af37] fill-[#d4af37]" />
          <span className="font-serif-lux text-xl font-bold tracking-widest text-gold-gradient">
            SMART MOYI
          </span>
        </div>

        <div className="space-y-6 z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold font-serif-lux text-white leading-tight">
            Register your <br /><span className="text-gold-gradient">Wedding registry</span>
          </h2>
          <p className="text-sm text-purple-200/50 max-w-md font-light leading-relaxed">
            Create an organizer account to catalog guest logs, build custom themes, and broadcast live screens instantly.
          </p>
        </div>

        <div className="text-xs text-purple-300/30 z-10">
          &copy; 2026 SMART MOYI Enterprise. Protected by secure RBAC encryption.
        </div>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex flex-col justify-center items-center px-6 py-12 md:px-12 lg:w-1/2 relative bg-black/20">
        <div className="w-full max-w-md space-y-8">
          
          <div className="text-center lg:text-left space-y-2">
            <h1 className="text-3xl font-serif-lux font-bold tracking-tight text-white">Get Started</h1>
            <p className="text-xs text-purple-200/50">Register a new wedding organizer account</p>
          </div>

          {errorMessage && (
            <div className="flex items-center space-x-2.5 p-4 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-rose-300 text-xs animate-shake">
              <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Organizer Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-purple-300/30" />
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="E.g., Anand S"
                  className="w-full bg-purple-950/20 border border-white/10 rounded-xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-[#d4af37]/50"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-purple-300/30" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-purple-950/20 border border-white/10 rounded-xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-purple-300/30 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-purple-300/30" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-purple-950/20 border border-white/10 rounded-xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-[#d4af37]/50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gold-gradient text-purple-950 font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer border-0 transition-all hover:opacity-90"
            >
              <span>{isLoading ? "Creating..." : "Register Account"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="text-center text-xs text-purple-300/40">
            <span>Already have an account? </span>
            <Link href="/login" className="text-[#f7e7b4] font-semibold hover:underline">
              Sign In
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}
