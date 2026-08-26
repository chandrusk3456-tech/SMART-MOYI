"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { 
  Heart, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Chrome, 
  AlertTriangle,
  ArrowRight,
  Sparkles
} from "lucide-react";

const BACKEND_URL = "http://localhost:5000";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Authentication failed");
      }

      // Save cookie session
      const maxAge = rememberMe ? 31536000 : 86400; // 1 year vs 1 day
      document.cookie = `auth-token=${data.token}; path=/; max-age=${maxAge}; SameSite=Lax`;

      // Redirect depending on user Role
      if (data.user.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/user/home");
      }
    } catch (err: any) {
      setErrorMessage(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const mockEmail = email || "user@example.com";
      const res = await fetch(`${BACKEND_URL}/api/auth/google`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          email: mockEmail,
          name: mockEmail.split("@")[0].toUpperCase(),
          googleToken: "MOCK_G_TOKEN_" + Date.now()
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Google login failed");
      }

      document.cookie = `auth-token=${data.token}; path=/; max-age=86400; SameSite=Lax`;

      if (data.user.role === "admin") {
        router.push("/admin/dashboard");
      } else {
        router.push("/user/home");
      }
    } catch (err: any) {
      setErrorMessage(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center lg:justify-end lg:pr-32 relative overflow-hidden font-sans bg-[#07030e] text-white selection:bg-[#d4af37]/30">
      
      {/* 1. Cinematic Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?w=1600&auto=format&fit=crop&q=80" 
          alt="Premium Wedding Mandap"
          className="w-full h-full object-cover animate-bg-zoom filter brightness-95"
        />
        {/* Dark Vignette and Purple/Gold Glow Overlays */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/45 to-purple-950/50 z-10" />
        <div className="absolute inset-0 bg-radial-vignette z-15" />
      </div>

      {/* Decorative Golden Floating Particles (CSS animated) */}
      <div className="absolute inset-0 z-20 pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/3 w-1.5 h-1.5 bg-[#d4af37] rounded-full blur-[1px] animate-float-slow" />
        <div className="absolute top-1/2 left-2/3 w-1.5 h-1.5 bg-[#d4af37] rounded-full blur-[1px] animate-float-medium" />
        <div className="absolute top-2/3 left-1/4 w-2 h-2 bg-[#d4af37] rounded-full blur-[2px] animate-float-fast" />
      </div>

      {/* Left side desktop taglines */}
      <div className="hidden lg:flex lg:flex-col lg:w-1/2 absolute left-24 top-1/2 -translate-y-1/2 z-25 text-left space-y-6 max-w-lg">
        <div className="flex items-center space-x-2.5">
          <Heart className="h-6 w-6 text-[#d4af37] fill-[#d4af37]" />
          <span className="font-serif-lux text-xl font-bold tracking-widest text-gold-gradient">
            SMART MOYI
          </span>
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold font-serif-lux text-white leading-tight">
            Make Every <br /><span className="text-gold-gradient">Blessing Count</span>
          </h2>
          <p className="text-sm text-purple-100/60 leading-relaxed font-light">
            Manage Wedding Contributions, AI Voice Entries, QR Payments, Live Displays &amp; Digital Memory Books—all in one place.
          </p>
        </div>
      </div>

      {/* 2. Glassmorphic Login Card */}
      <div className="w-full max-w-md px-6 z-25 relative animate-fade-in-up">
        <div className="bg-[#140f23]/75 backdrop-blur-[20px] border border-[#d4af37]/35 rounded-[24px] p-8 md:p-10 shadow-2xl shadow-black/80 hover:border-[#d4af37]/65 transition-all duration-500">
          
          {/* Logo & Taglines for Tablet/Mobile viewport sizes */}
          <div className="text-center space-y-3 mb-6">
            <div className="flex items-center justify-center space-x-2 lg:hidden">
              <Heart className="h-5 w-5 text-[#d4af37] fill-[#d4af37]" />
              <span className="font-serif-lux text-lg font-bold tracking-widest text-gold-gradient">SMART MOYI</span>
            </div>
            
            <h1 className="text-2xl font-serif-lux font-bold tracking-tight text-white">Sign In</h1>
            <p className="text-[10px] text-purple-200/50 uppercase font-bold tracking-wider">Make Every Blessing Count</p>
          </div>

          {errorMessage && (
            <div className="flex items-center space-x-2.5 p-4 bg-rose-500/10 border border-rose-500/25 rounded-2xl text-rose-300 text-xs mb-5">
              <AlertTriangle className="h-4.5 w-4.5 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleEmailLogin} className="space-y-5">
            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-[#d4af37]/60" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@smartmoyi.com"
                  className="w-full bg-purple-950/20 border border-white/10 rounded-xl pl-10 pr-4 py-3.5 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-[#d4af37]/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-[#d4af37]/60" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-purple-950/20 border border-white/10 rounded-xl pl-10 pr-12 py-3.5 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-[#d4af37]/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-purple-300/30 hover:text-white cursor-pointer border-0 bg-transparent"
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs">
              <label className="flex items-center space-x-2 text-purple-300/60 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-white/10 bg-purple-950 text-[#d4af37] focus:ring-0" 
                />
                <span>Remember Me</span>
              </label>

              <a href="#" className="text-purple-300/40 hover:text-[#f7e7b4] transition-all">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gold-gradient text-purple-950 font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer border-0 transition-all hover:opacity-90"
            >
              <span>{isLoading ? "Signing In..." : "Sign In"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="relative my-6 text-center">
            <span className="text-[10px] text-purple-300/30 uppercase bg-[#140f23]/90 px-4 relative z-10 font-bold">Or continue with</span>
            <hr className="absolute top-1/2 left-0 right-0 border-white/5 z-0" />
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={isLoading}
            className="w-full py-3.5 rounded-xl border border-white/10 bg-purple-950/20 hover:bg-purple-950/50 text-xs font-semibold text-purple-200 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Chrome className="h-4 w-4 text-[#d4af37]" />
            <span>Continue with Google</span>
          </button>

          <div className="text-center text-xs text-purple-300/40 mt-5">
            <span>New user organizer? </span>
            <Link href="/signup" className="text-[#f7e7b4] font-semibold hover:underline">
              Create Account
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}
