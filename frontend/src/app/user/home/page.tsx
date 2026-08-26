"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Heart, 
  Sparkles, 
  Mic, 
  Printer, 
  Tv, 
  QrCode, 
  BookOpen, 
  MessageSquare,
  ChevronDown, 
  Check, 
  Star, 
  TrendingUp, 
  Users, 
  Globe, 
  ShieldCheck, 
  ArrowRight,
  Menu,
  X,
  PhoneCall,
  LogOut,
  Laptop,
  Smartphone,
  Tablet,
  Maximize2
} from "lucide-react";

function ScrollReveal({ children, animation = "fade-up", delay = 0, onReveal }: { children: React.ReactNode; animation?: string; delay?: number; onReveal?: () => void }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (onReveal) onReveal();
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.05 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const getAnimationClass = () => {
    switch (animation) {
      case "fade-up":
        return isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12";
      case "fade-scale":
        return isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95";
      case "slide-left":
        return isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12";
      case "slide-right":
        return isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12";
      case "zoom-in":
        return isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95";
      default:
        return isVisible ? "opacity-100" : "opacity-0";
    }
  };

  return (
    <div
      ref={ref}
      className={`transition-all duration-[800ms] transform ${getAnimationClass()}`}
      style={{ transitionDelay: `${delay}ms`, transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)" }}
    >
      {children}
    </div>
  );
}

function AnimatedCounter({ target, suffix = "", start = false }: { target: number; suffix?: string; start?: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startVal = 0;
    const end = target;
    if (startVal === end) return;

    const totalDuration = 1800;
    const step = () => {
      startVal += Math.ceil(end / 80);
      if (startVal >= end) {
        setCount(end);
      } else {
        setCount(startVal);
        setTimeout(step, 22);
      }
    };
    step();
  }, [target, start]);

  return <span>{count.toLocaleString()}{suffix}</span>;
}

export default function UserHomePage() {
  // Mobile Nav Toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Authentication State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Guest");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // FAQ Accordion State (10 FAQs)
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Testimonials Slider State (6 Testimonials)
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Themes Carousel State (7 Themes)
  const [activeTheme, setActiveTheme] = useState(0);

  // Lightbox State
  const [lightboxItem, setLightboxItem] = useState<any | null>(null);

  // Failed Images Fallback state
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [showcaseFailCount, setShowcaseFailCount] = useState<Record<string, number>>({});
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);

  const getShowcaseImageSrc = (item: any) => {
    const fails = showcaseFailCount[item.title] || 0;
    if (fails === 0) return item.img;
    if (fails === 1) return item.fallback;
    return item.local;
  };

  const handleShowcaseError = (title: string) => {
    setShowcaseFailCount(prev => ({
      ...prev,
      [title]: (prev[title] || 0) + 1
    }));
  };

  useEffect(() => {
    const match = document.cookie.match(/(^| )auth-token=([^;]+)/);
    if (match && match[2]) {
      try {
        const payload = JSON.parse(Buffer.from(match[2], "base64").toString("utf-8"));
        setUserName(payload.email.split("@")[0].toUpperCase());
        setIsLoggedIn(true);
      } catch (e) {
        console.error(e);
      }
    }

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleLogout = () => {
    // Delete session token cookie
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    setIsLoggedIn(false);
    setShowLogoutConfirm(false);
    window.location.reload();
  };

  const featuresList = [
    { icon: <Mic className="h-6 w-6 text-[#d4af37]" />, title: "AI Voice Entry", desc: "Speak entries naturally in English or Tamil to capture contributions." },
    { icon: <Printer className="h-6 w-6 text-[#d4af37]" />, title: "Instant Receipts", desc: "Print elegant physical slips at the counter and dispatch WhatsApp logs." },
    { icon: <Tv className="h-6 w-6 text-[#d4af37]" />, title: "Live Venue Display", desc: "Display real-time transaction scrolls and top contributors on screens." },
    { icon: <QrCode className="h-6 w-6 text-[#d4af37]" />, title: "Secure QR Payments", desc: "Seamless instant checks using GPay, PhonePe, Paytm, and standard UPI." },
    { icon: <BookOpen className="h-6 w-6 text-[#d4af37]" />, title: "Memory Book", desc: "Record audio messages and compile guest photos in a digital memoir." },
    { icon: <MessageSquare className="h-6 w-6 text-[#d4af37]" />, title: "Guest Reviews", desc: "Enable family ratings and comment feedback to review registry ledger accuracy." }
  ];

  const galleryItems = [
    {
      title: "Memory Book Designs",
      desc: "Luxury gold foil wedding keepsakes",
      img: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&auto=format&fit=crop&q=80",
      height: "h-56"
    },
    {
      title: "QR Payment Standee",
      desc: "Instant UPI desk registers",
      img: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?w=600&auto=format&fit=crop&q=80",
      height: "h-72"
    },
    {
      title: "Live LED Display",
      desc: "Venue live broadcast screen ticker",
      img: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&auto=format&fit=crop&q=80",
      height: "h-60"
    },
    {
      title: "Accountant Desk Setup",
      desc: "Wedding counter cash registers",
      img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=600&auto=format&fit=crop&q=80",
      height: "h-64"
    },
    {
      title: "Physical Receipt Slips",
      desc: "Thermal ack slips",
      img: "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=600&auto=format&fit=crop&q=80",
      height: "h-68"
    },
    {
      title: "Guest Photo Logs",
      desc: "Guests photo moments",
      img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&auto=format&fit=crop&q=80",
      height: "h-56"
    },
    {
      title: "Gold Foil Album Covers",
      desc: "Premium albums",
      img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80",
      height: "h-64"
    },
    {
      title: "Tablet Ledger Logs",
      desc: "Digital registration screen",
      img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&auto=format&fit=crop&q=80",
      height: "h-60"
    }
  ];

  const showcaseItems = [
    {
      title: "Customer Website",
      desc: "Modern premium customer website showcasing wedding services.",
      img: "/images/software/customer-website.png",
      fallback: "https://picsum.photos/1600/900?random=101",
      local: "/images/software/customer-website.svg"
    },
    {
      title: "Admin Dashboard",
      desc: "Professional analytics dashboard with reports and statistics.",
      img: "https://source.unsplash.com/1600x900/?dashboard,analytics,admin",
      fallback: "https://picsum.photos/1600/900?random=102",
      local: "/images/software/admin-dashboard.svg"
    },
    {
      title: "AI Voice Entry",
      desc: "Voice-powered guest registration with multilingual support.",
      img: "https://source.unsplash.com/1600x900/?voice,assistant,microphone",
      fallback: "https://picsum.photos/1600/900?random=103",
      local: "/images/software/ai-voice.svg"
    },
    {
      title: "Manual Guest Entry",
      desc: "Simple and fast manual guest registration interface.",
      img: "https://source.unsplash.com/1600x900/?tablet,form,data-entry",
      fallback: "https://picsum.photos/1600/900?random=104",
      local: "/images/software/manual-entry.svg"
    },
    {
      title: "QR Payment",
      desc: "Instant digital payment with QR code support.",
      img: "https://source.unsplash.com/1600x900/?qr,payment,upi",
      fallback: "https://picsum.photos/1600/900?random=105",
      local: "/images/software/qr-payment.svg"
    },
    {
      title: "Live LED Display",
      desc: "Real-time contribution display for wedding events.",
      img: "https://source.unsplash.com/1600x900/?led,display,event",
      fallback: "https://picsum.photos/1600/900?random=106",
      local: "/images/software/live-display.svg"
    },
    {
      title: "Receipt Management",
      desc: "Digital and thermal receipt generation.",
      img: "https://source.unsplash.com/1600x900/?receipt,billing,printer",
      fallback: "https://picsum.photos/1600/900?random=107",
      local: "/images/software/receipt-management.svg"
    },
    {
      title: "WhatsApp Receipt",
      desc: "Automatic WhatsApp confirmation and receipt delivery.",
      img: "https://source.unsplash.com/1600x900/?whatsapp,mobile,message",
      fallback: "https://picsum.photos/1600/900?random=108",
      local: "/images/software/whatsapp-receipt.svg"
    },
    {
      title: "SMS Notification",
      desc: "Instant SMS acknowledgement to guests.",
      img: "https://source.unsplash.com/1600x900/?sms,mobile,notification",
      fallback: "https://picsum.photos/1600/900?random=109",
      local: "/images/software/sms-notification.svg"
    },
    {
      title: "Digital Memory Book",
      desc: "Beautiful digital memory book with guest contributions.",
      img: "https://source.unsplash.com/1600x900/?photo-album,wedding,book",
      fallback: "https://picsum.photos/1600/900?random=110",
      local: "/images/software/memory-book.svg"
    },
    {
      title: "Theme Customization",
      desc: "Customize wedding themes with live previews.",
      img: "https://source.unsplash.com/1600x900/?design,customization,ui",
      fallback: "https://picsum.photos/1600/900?random=111",
      local: "/images/software/theme-customization.svg"
    },
    {
      title: "Reports & Analytics",
      desc: "Advanced reports with financial insights.",
      img: "https://source.unsplash.com/1600x900/?analytics,graph,finance",
      fallback: "https://picsum.photos/1600/900?random=112",
      local: "/images/software/reports-analytics.svg"
    },
    {
      title: "User Management",
      desc: "Manage users, permissions, and access roles.",
      img: "https://source.unsplash.com/1600x900/?team,users,management",
      fallback: "https://picsum.photos/1600/900?random=113",
      local: "/images/software/user-management.svg"
    },
    {
      title: "Package Management",
      desc: "Manage plans, pricing, and customer subscriptions.",
      img: "https://source.unsplash.com/1600x900/?pricing,subscription,software",
      fallback: "https://picsum.photos/1600/900?random=114",
      local: "/images/software/package-management.svg"
    }
  ];

  const pricingPlans = [
    {
      name: "Basic",
      price: "₹3,999",
      desc: "Perfect for smaller family gatherings.",
      features: ["Digital Moyi Entry logs", "Manual entry interface", "Excel spreadsheet data exports", "Basic reports analytics", "Email transaction notifications"],
      popular: false,
      btnText: "Choose Basic"
    },
    {
      name: "Premium",
      price: "₹7,999",
      desc: "Our most popular setup for grand wedding registries.",
      features: ["Everything in Basic", "AI Voice translation parser", "Live Display screen casting", "Guest Photo Capture uploads", "WhatsApp & SMS automated dispatches", "Detailed analytics dashboards", "Secure QR payment integration"],
      popular: true,
      btnText: "Choose Premium"
    },
    {
      name: "Royal Memory",
      price: "₹14,999",
      desc: "The ultimate package for a state-of-the-art registry.",
      features: ["Everything in Premium", "Guest Voice Memories storage", "Physical + PDF Memory Book generation", "1,000+ custom themes layout", "Custom branding configuration", "Priority 24/7 technical coordinator support"],
      popular: false,
      btnText: "Choose Royal"
    }
  ];

  const themes = [
    { 
      name: "Royal Gold", 
      desc: "Luxury royal wedding with rich golden aesthetics.", 
      img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
      fallback: "/images/themes/royal-gold.svg",
      bgClass: "from-amber-950 via-black to-[#d4af37]/20 border-[#d4af37]/40 text-[#f7e7b4]",
      accent: "#d4af37"
    },
    { 
      name: "Traditional Tamil", 
      desc: "Authentic Tamil wedding traditions with timeless elegance.", 
      img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=80",
      fallback: "/images/themes/traditional-tamil.svg",
      bgClass: "from-rose-950 via-black to-[#d4af37]/20 border-rose-900/40 text-rose-200",
      accent: "#b91c1c"
    },
    { 
      name: "Floral Bloom", 
      desc: "Beautiful floral-inspired wedding memories.", 
      img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
      fallback: "/images/themes/floral-bloom.svg",
      bgClass: "from-pink-950 via-black to-[#d4af37]/20 border-pink-900/40 text-pink-200",
      accent: "#ec4899"
    },
    { 
      name: "Luxury Velvet", 
      desc: "Premium velvet styling with royal elegance.", 
      img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
      fallback: "/images/themes/luxury-velvet.svg",
      bgClass: "from-purple-950 via-black to-[#d4af37]/20 border-purple-900/40 text-purple-200",
      accent: "#a855f7"
    },
    { 
      name: "Classic Pearl", 
      desc: "Minimal elegance with timeless pearl accents.", 
      img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
      fallback: "/images/themes/classic-pearl.svg",
      bgClass: "from-slate-900 via-black to-slate-800 border-white/10 text-slate-100",
      accent: "#f1f5f9"
    },
    { 
      name: "Modern Neon", 
      desc: "Modern digital wedding experience.", 
      img: "https://images.unsplash.com/photo-1520854221256-17451cc35953?auto=format&fit=crop&w=1200&q=80",
      fallback: "/images/themes/modern-neon.svg",
      bgClass: "from-blue-950 via-black to-indigo-900 border-blue-500/30 text-blue-100",
      accent: "#3b82f6"
    },
    { 
      name: "Minimalist Ivory", 
      desc: "Simple, elegant and sophisticated wedding design.", 
      img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80",
      fallback: "/images/themes/minimalist-ivory.svg",
      bgClass: "from-neutral-900 via-black to-neutral-800 border-white/10 text-neutral-100",
      accent: "#f5f5f7"
    }
  ];

  const testimonials = [
    { name: "Dr. K. Swaminathan", loc: "Madurai Venue", review: "SMART MOYI transformed our wedding ledger management. The AI voice translation in Tamil saved us hours of typing name spellings, and guests loved the scrolling LED display!" },
    { name: "Meera & Rajesh", loc: "Chennai Mahal", review: "The QR code payments were extremely secure and fast. Our family received instant PDF receipts via WhatsApp, and the digital memory book is something we will keep forever." },
    { name: "Anand Subbiah", loc: "Coimbatore G Hall", review: "Best investment we made for our daughter's wedding. The manual counter balance matched the digital report logs down to the last rupee. Zero discrepancy!" },
    { name: "Priya Chandru", loc: "Karaikudi Palace", review: "The Tamil voice translation parsed our village names perfectly. Everyone commented on how premium the live scrolls on the venue projector screens looked!" },
    { name: "Subramanian N", loc: "Trichy Convention Center", review: "Printing billing receipts in both Tamil and English made it highly accessible for our elders. Outstanding SaaS software and solid support." },
    { name: "Devika & Gautam", loc: "Salem Hall", review: "We subscribed to the Royal Memory package. Downloading the compiled guest photos and voice recordings in a high-resolution PDF memory book was incredible." }
  ];

  const faqItems = [
    { q: "How does AI Voice Entry work?", a: "Accountants speak names, hometown details, or amounts into the mic. Our backend translates voice to text, parses the contribution metadata, and populates the fields." },
    { q: "Can guests pay using UPI?", a: "Yes. The platform generates dynamic UPI QR codes supporting all popular channels including Google Pay, PhonePe, Paytm, and BHIM." },
    { q: "Can I customize the themes?", a: "Absolutely. Choose from over 1,000+ theme configurations (Royal Gold, Traditional, Minimalist) to match your wedding invitations." },
    { q: "Can I download reports?", a: "Yes. Access detailed CSV, Excel spreadsheet data, and PDF audit records directly from your workspace." },
    { q: "Can I print the Memory Book?", a: "Yes. The digital Memory Book compiles into a high-resolution print-ready PDF containing guest photos, contribution details, and QR codes for voice playback." },
    { q: "Is the WhatsApp receipt automated?", a: "Yes. Immediately upon transaction confirmation, our gateway dispatches a thank-you note and receipt PDF to the guest's mobile number." },
    { q: "Does it work without active internet?", a: "Yes. The entry app works offline, caching transactions locally. The records auto-sync once the network is restored." },
    { q: "Are there transaction limits?", a: "No. The system handles unlimited contributions, guests, and scrolling LED display elements without limit." },
    { q: "What is the difference between plans?", a: "Basic supports manual data entries and exports. Premium adds AI translation and SMS. Royal Memory includes full voice registers and premium print books." },
    { q: "Is guest data secure?", a: "Yes. SMART MOYI complies with high-level encryption standards to secure guest details, photos, and payment logs." }
  ];

  return (
    <div className="min-h-screen bg-[#07030e] text-white font-sans selection:bg-[#d4af37]/30 selection:text-white relative">
      
      {/* Scroll Progress Indicator Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#d4af37] to-[#f7e7b4] z-[100] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />
      
      {/* BACKGROUND DECORATIVE AURA */}
      <div className="absolute top-0 left-0 right-0 h-[600px] bg-gradient-to-b from-[#8b5cf6]/5 to-transparent pointer-events-none z-0" />
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* ======================================================
          HEADER (Dynamic Authentication Sticky Navbar)
          ====================================================== */}
      <header className={`sticky top-0 z-50 transition-all duration-300 no-print ${
        scrolled 
          ? "bg-[#07030e]/90 backdrop-blur-md border-b border-white/5" 
          : "bg-transparent border-b border-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/user/home" className="flex items-center space-x-2.5 group">
            <Heart className="h-6 w-6 text-[#d4af37] fill-[#d4af37] transition-transform group-hover:scale-110" />
            <span className="font-serif-lux text-xl font-bold tracking-widest text-gold-gradient">
              SMART MOYI
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold text-purple-200/75">
            <Link href="/" className="hover:text-white transition-all">Home</Link>
            <a href="#about" className="hover:text-white transition-all">About Us</a>
            <a href="#features" className="hover:text-white transition-all">Solutions</a>
            <a href="#packages" className="hover:text-white transition-all">Packages</a>
            <a href="#gallery" className="hover:text-white transition-all">Gallery</a>
            <Link href="/contact" className="hover:text-white transition-all">Contact</Link>
          </nav>

          {/* Dynamic CTAs */}
          <div className="hidden md:flex items-center space-x-5">
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => setShowLogoutConfirm(true)}
                  className="border border-rose-500/30 hover:bg-rose-500/10 text-rose-400 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer bg-transparent"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <>
                <Link 
                  href="/login" 
                  className="text-xs font-bold text-[#f7e7b4] hover:underline"
                >
                  Sign In
                </Link>
                <a 
                  href="#cta"
                  className="bg-gold-gradient text-purple-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-[#d4af37]/10 hover:opacity-90 transition-all"
                >
                  <span>Book Demo</span>
                  <PhoneCall className="h-3.5 w-3.5" />
                </a>
              </>
            )}
          </div>

          {/* Hamburger (Mobile) */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-purple-200 focus:outline-none border-0 bg-transparent cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#07030e] border-b border-white/5 px-6 py-6 space-y-4 text-sm font-semibold flex flex-col">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">Home</Link>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">About Us</a>
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">Solutions</a>
            <a href="#packages" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">Packages</a>
            <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">Gallery</a>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">Contact</Link>
            <hr className="border-white/5 my-2" />
            {isLoggedIn ? (
              <>
                <button 
                  onClick={() => { setMobileMenuOpen(false); setShowLogoutConfirm(true); }} 
                  className="border border-rose-500/30 text-rose-400 font-bold py-3 rounded-xl text-center flex items-center justify-center gap-2 bg-transparent cursor-pointer w-full"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="text-[#f7e7b4]">Sign In</Link>
                <a href="#cta" onClick={() => setMobileMenuOpen(false)} className="bg-gold-gradient text-purple-950 font-bold py-3 rounded-xl text-center flex items-center justify-center gap-2">
                  <span>Book Demo</span>
                  <PhoneCall className="h-4 w-4" />
                </a>
              </>
            )}
          </div>
        )}
      </header>

      {/* Custom Logout Confirmation Overlay */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-[#07030e] border border-red-500/20 p-8 rounded-3xl max-w-sm w-full text-center space-y-6">
            <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-400 border border-red-500/20">
              <LogOut className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white font-serif-lux">Confirm Sign Out</h3>
              <p className="text-xs text-purple-200/50">Are you sure you want to log out of your wedding registry manager workspace?</p>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-3 rounded-xl bg-purple-950/40 hover:bg-purple-950/60 border border-white/5 text-xs text-purple-200 font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button 
                onClick={handleLogout}
                className="flex-1 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold border-0 cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================
          HERO SECTION
          ====================================================== */}
      <section id="hero" className="max-w-7xl mx-auto px-6 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Side Info */}
        <div className="space-y-8 text-left animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-purple-950/40 border border-[#d4af37]/30 px-4 py-1.5 rounded-full text-[10px] text-[#f7e7b4] uppercase font-bold tracking-wider">
            <Star className="h-3.5 w-3.5 fill-[#d4af37] text-[#d4af37]" />
            <span>Trusted by Wedding Families</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-extrabold font-serif-lux tracking-tight leading-tight">
              Make Every <br />
              <span className="text-gold-gradient">Blessing Count</span>
            </h1>
            <p className="text-sm text-purple-200/60 max-w-lg leading-relaxed font-light">
              The Smart Way to Collect, Manage &amp; Celebrate Wedding Contributions with AI-powered Voice Entry, QR Payments, Live Display and Digital Memory Book.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <a 
              href="#features"
              className="bg-gold-gradient text-purple-950 font-bold px-7 py-3.5 rounded-xl text-xs flex items-center gap-1.5 shadow-lg shadow-[#d4af37]/15 hover:scale-105 transition-all"
            >
              <span>Explore Solutions</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <a 
              href="#packages"
              className="border border-[#d4af37]/35 text-[#f7e7b4] hover:bg-[#d4af37]/10 font-bold px-7 py-3.5 rounded-xl text-xs transition-all"
            >
              View Packages
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {["AI Voice Entry", "QR Payment", "Memory Book", "Live Display", "WhatsApp Receipt", "Photo Capture"].map((p, idx) => (
              <span 
                key={idx} 
                className="bg-purple-950/20 border border-white/5 px-3.5 py-1.5 rounded-xl text-[10px] text-purple-200 font-semibold"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Right Side - Blended Traditional Indian Couple Artwork (No cards, no frames) */}
        <div className="relative w-full h-[450px] md:h-[550px] flex items-end justify-center lg:justify-end animate-fade-in-up delay-100 overflow-hidden">
          {/* Ambient Glow Aura Behind Couple */}
          <div className="absolute w-[80%] h-[80%] bg-[#d4af37]/5 rounded-full blur-[80px] bottom-0 right-0 pointer-events-none z-0" />
          
          <div className="relative w-full h-full lg:w-[90%] max-w-md aspect-[3/4] z-10">
            <Image 
              src="/wedding_bg.jpg" 
              alt="South Indian Wedding Couple"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-bottom"
            />

            {/* Seamless edge-fade gradients blending couple into the absolute dark purple page background */}
            {/* Top Fade */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#07030e] to-transparent pointer-events-none" />
            {/* Bottom Fade */}
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#07030e] to-transparent pointer-events-none" />
            {/* Left Fade */}
            <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#07030e] to-transparent pointer-events-none" />
            {/* Right Fade */}
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#07030e] to-transparent pointer-events-none" />

            {/* Ambient Purple Tint Overlay */}
            <div className="absolute inset-0 bg-purple-950/20 mix-blend-color pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/10 via-transparent to-black/30 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ======================================================
          FEATURES SECTION
          ====================================================== */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 relative z-10 space-y-12">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold font-serif-lux">
              Everything You Need For A <span className="text-gold-gradient">Modern Wedding</span> Contribution Experience
            </h2>
            <p className="text-xs text-purple-200/40 font-light">Designed for organizers, built for seamless guest entries.</p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuresList.map((feat, idx) => (
            <ScrollReveal key={idx} animation="fade-up" delay={idx * 150}>
              <div className="glass-card p-8 border-white/5 space-y-4 hover:-translate-y-1 transition-all duration-300 group">
                <div className="w-12 h-12 bg-purple-950/40 rounded-2xl flex items-center justify-center border border-white/5 group-hover:border-[#d4af37]/35 transition-all">
                  {feat.icon}
                </div>
                <div className="space-y-2 text-left">
                  <h4 className="text-sm font-bold text-white font-serif-lux group-hover:text-[#f7e7b4] transition-all">{feat.title}</h4>
                  <p className="text-xs text-purple-200/50 leading-relaxed font-light">{feat.desc}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ======================================================
          HOW IT WORKS
          ====================================================== */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20 relative z-10 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-bold font-serif-lux">Simple 4-Step timeline</h2>
          <p className="text-xs text-purple-200/40">How SMART MOYI streamlines registry collections at the venue</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-[45px] left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/25 to-transparent z-0" />
          {[
            { step: "01", title: "Guest Visits Wedding", desc: "Arrives at the registration desk. No queues or paper logs." },
            { step: "02", title: "Chooses Voice / Manual", desc: "Speaks hometown details or enters payment configurations." },
            { step: "03", title: "Makes QR Payment", desc: "Scans customized UPI code to transfer contributions instantly." },
            { step: "04", title: "Receives Receipt Logs", desc: "Receives instant WhatsApp slips, and name is recorded in memory book." }
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center space-y-4 relative z-10">
              <div className="w-12 h-12 bg-purple-950/60 border border-[#d4af37]/30 text-[#f7e7b4] rounded-full flex items-center justify-center font-bold text-xs">
                {item.step}
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-white">{item.title}</h4>
                <p className="text-[11px] text-purple-200/50 leading-relaxed font-light px-4">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================================================
          SOFTWARE INTERFACE SHOWCASE (Device Frames & Lightbox)
          ====================================================== */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-10 space-y-12">
        <ScrollReveal animation="fade-up">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold font-serif-lux">Software Interface Showcase</h2>
            <p className="text-xs text-purple-200/40">Explore interactive previews of the wedding contribution platform.</p>
          </div>
        </ScrollReveal>

        <div className="space-y-16">
          {showcaseItems.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <ScrollReveal key={idx} animation={isEven ? "slide-left" : "slide-right"}>
                <div 
                  className={`flex flex-col lg:flex-row items-center gap-12 ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Left Side: Showcase Image Container */}
                  <div className="flex-1 w-full aspect-video rounded-[20px] overflow-hidden border border-white/5 hover:border-[#d4af37]/35 relative group shadow-2xl transition-all duration-300">
                    <Image
                      src={getShowcaseImageSrc(item)}
                      alt={item.title}
                      fill
                      loading="lazy"
                      decoding="async"
                      onError={() => handleShowcaseError(item.title)}
                      className="object-cover w-full h-full rounded-[20px] transition-transform duration-300 group-hover:scale-105"
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                    
                    {/* View Preview Button overlaying on hover */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button 
                        onClick={() => setLightboxItem(item)}
                        className="bg-[#d4af37] text-purple-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-[#d4af37]/10 transform scale-90 group-hover:scale-100 transition-transform duration-300 border-0 cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>View Preview</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Side: Text & Actions card */}
                  <div className="flex-1 w-full bg-[#140f23]/40 backdrop-blur-sm border border-white/5 rounded-[24px] p-8 md:p-10 space-y-6 hover:border-[#d4af37]/20 transition-all duration-300 shadow-xl">
                    <div className="space-y-3">
                      <span className="text-[9px] uppercase font-bold text-[#d4af37] tracking-widest bg-[#d4af37]/10 px-2.5 py-1 rounded-md border border-[#d4af37]/20 inline-block">
                        SMART MOYI MODULE
                      </span>
                      <h3 className="text-2xl font-bold text-white font-serif-lux">{item.title}</h3>
                      <p className="text-xs text-purple-200/50 leading-relaxed font-light">{item.desc}</p>
                    </div>

                    <div className="flex items-center space-x-4 pt-2">
                      <button 
                        onClick={() => setLightboxItem(item)}
                        className="bg-purple-950/60 hover:bg-[#d4af37]/20 border border-[#d4af37]/30 text-[#f7e7b4] px-5 py-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>Open in Lightbox</span>
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-fade-in">
          <div className="max-w-xl w-full bg-[#07030e] border border-white/10 rounded-3xl p-6 relative flex flex-col items-center space-y-6">
            <button 
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 text-purple-300/40 hover:text-white border-0 bg-transparent cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
            <div className="text-center">
              <h3 className="text-xl font-bold text-white font-serif-lux">{lightboxItem.title}</h3>
              <p className="text-xs text-purple-200/50 mt-1">{lightboxItem.desc}</p>
            </div>
            <div className="w-full aspect-video rounded-2xl border border-white/5 overflow-hidden relative bg-black shadow-2xl">
              <Image 
                src={getShowcaseImageSrc(lightboxItem)}
                alt={lightboxItem.title}
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      )}

      {/* ======================================================
          PACKAGES SECTION
          ====================================================== */}
      <section id="packages" className="max-w-6xl mx-auto px-6 py-20 relative z-10 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-serif-lux">Choose Your Perfect Package</h2>
          <p className="text-xs text-purple-200/40">Transparent registry tier models suited for any event size</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`p-8 rounded-3xl border flex flex-col justify-between relative overflow-hidden transition-all duration-300 ${
                plan.popular 
                  ? "border-[#d4af37]/40 bg-gradient-to-b from-[#d4af37]/5 to-transparent shadow-xl shadow-[#d4af37]/5" 
                  : "border-white/5 bg-purple-950/10 hover:border-purple-500/20"
              }`}
            >
              {plan.popular && (
                <span className="absolute top-4 right-4 text-[9px] uppercase font-bold text-purple-950 bg-gold-gradient px-3 py-1 rounded-full">
                  Most Popular
                </span>
              )}

              <div className="space-y-6 text-left">
                <div>
                  <h3 className="text-lg font-bold text-white font-serif-lux">{plan.name}</h3>
                  <p className="text-xs text-purple-300/40 mt-1 leading-relaxed">{plan.desc}</p>
                </div>

                <div className="flex items-baseline space-x-1">
                  <span className="text-3xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-[10px] text-purple-300/40">/ wedding registry</span>
                </div>

                <ul className="space-y-3 border-t border-white/5 pt-5">
                  {plan.features.map((f, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-[11px] text-purple-200/70">
                      <Check className="h-4 w-4 text-[#d4af37] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <button 
                  className={`w-full py-3.5 rounded-xl text-xs font-bold transition-all cursor-pointer border-0 ${
                    plan.popular
                      ? "bg-gold-gradient text-purple-950 shadow-md shadow-[#d4af37]/10 hover:opacity-90"
                      : "bg-purple-950/30 hover:bg-purple-950/50 text-[#f7e7b4]"
                  }`}
                >
                  {plan.btnText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================================================
          STATS SECTION
          ====================================================== */}
      <section className="max-w-5xl mx-auto px-6 py-20 relative z-10 text-center space-y-12">
        <ScrollReveal animation="fade-up">
          <div className="text-center space-y-2">
            <h2 className="text-3xl font-bold font-serif-lux">Why SMART MOYI?</h2>
            <p className="text-xs text-purple-200/40">Trusted platform stats recorded across regional events</p>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-scale" onReveal={() => setStatsVisible(true)}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-gradient-to-r from-purple-950/40 to-black border border-white/5 p-8 rounded-3xl">
            {[
              { target: 10000, suffix: "+", label: "Happy Families" },
              { target: 1200, suffix: "+", label: "Events Managed" },
              { target: 150000, suffix: "+", label: "Contributions Logged" },
              { target: 100, suffix: "+", label: "Cities Network" }
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <h2 className="text-2xl md:text-3xl font-extrabold text-[#f7e7b4]">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} start={statsVisible} />
                </h2>
                <p className="text-[10px] text-purple-200/50 uppercase font-semibold tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ======================================================
          LIVE DISPLAY PREVIEW
          ====================================================== */}
      <section className="max-w-5xl mx-auto px-6 py-20 relative z-10 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-serif-lux">Live Display LED board preview</h2>
          <p className="text-xs text-purple-200/40">Real-time scrolling tickers projected at the wedding hall</p>
        </div>

        <div className="glass-card p-6 border-[#d4af37]/20 bg-black/40 overflow-hidden relative space-y-4">
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <span className="text-[9px] uppercase font-bold text-[#d4af37] tracking-widest flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#d4af37] animate-ping" />
              <span>Casting Scroll Online</span>
            </span>
            <span className="text-[10px] text-purple-200/50 font-serif-lux font-semibold">Priya &amp; Chandru Wedding</span>
          </div>

          <div className="h-12 flex items-center overflow-hidden relative bg-purple-950/15 rounded-xl border border-white/5">
            <div className="animate-marquee whitespace-nowrap text-xs text-[#f7e7b4] font-semibold space-x-12 flex">
              <span>🎉 Ramanathan (Madurai) contributed ₹5,000 &bull; "May the couple have a blissful life!"</span>
              <span>🎉 Meenakshi Sundaram contributed ₹2,500 &bull; "Happy wedding wishes!"</span>
              <span>🎉 Anand Kumar contributed ₹10,000 &bull; "Wishing a fantastic journey ahead!"</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          MEMORY BOOK PREVIEW
          ====================================================== */}
      <section className="max-w-4xl mx-auto px-6 py-20 relative z-10 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-serif-lux">Memory Book Preview</h2>
          <p className="text-xs text-purple-200/40">Printable memory catalogs containing guest blessings and voice playback codes</p>
        </div>

        <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-950/40 to-black border-2 border-[#d4af37]/35 shadow-2xl relative flex flex-col md:flex-row gap-8 items-center max-w-3xl mx-auto">
          <div className="w-32 h-32 rounded-2xl overflow-hidden relative shrink-0 border border-white/10">
            <Image 
              src="/wedding_couple.png" 
              alt="Memory Couple" 
              fill
              className="object-cover" 
            />
          </div>

          <div className="space-y-4 text-center md:text-left flex-1">
            <span className="text-[9px] uppercase font-bold text-[#d4af37] tracking-widest block">Digital Memory Log</span>
            <h3 className="text-xl font-bold text-white font-serif-lux">Priya &amp; Chandru Memories</h3>
            <p className="text-xs text-purple-200/50 leading-relaxed font-light">
              Contains scanned QR coordinates for audio voice logs playback, guest photos gallery, and bilingual translation records in English &amp; Tamil.
            </p>
            <button className="bg-transparent border border-[#d4af37]/30 text-[#f7e7b4] hover:bg-[#d4af37]/10 font-semibold px-5 py-2.5 rounded-xl text-xs cursor-pointer transition-all">
              Explore Themes
            </button>
          </div>
        </div>
      </section>

      {/* ======================================================
          THEMES CAROUSEL
          ====================================================== */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative z-10 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-serif-lux">Wedding Themes Carousel</h2>
          <p className="text-xs text-purple-200/40">Select a theme skin to preview live memory book templates</p>
        </div>

        {/* Carousel container: snap scroll on mobile, flex grid on desktop */}
        <div className="flex md:grid md:grid-cols-4 gap-6 overflow-x-auto snap-x snap-mandatory pb-4 select-none scrollbar-hide">
          {themes.map((t, idx) => {
            const active = activeTheme === idx;
            return (
              <div
                key={idx}
                onClick={() => setActiveTheme(idx)}
                className={`snap-center shrink-0 w-[260px] md:w-auto rounded-[20px] border bg-[#140f23]/60 overflow-hidden relative cursor-pointer shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                  active 
                    ? "border-[#d4af37] shadow-[#d4af37]/15 ring-2 ring-[#d4af37]/20" 
                    : "border-white/5 hover:border-[#d4af37]/45"
                }`}
              >
                {/* 16:9 image frame with zoom effect */}
                <div className="aspect-video w-full overflow-hidden relative">
                  <Image 
                    src={failedImages[t.name] ? t.fallback : t.img}
                    alt={t.name}
                    fill
                    sizes="(max-width: 768px) 260px, 300px"
                    onError={() => setFailedImages(prev => ({ ...prev, [t.name]: true }))}
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                  
                  {active && (
                    <span className="absolute top-2.5 right-2.5 bg-gold-gradient text-purple-950 text-[8px] font-bold uppercase px-2 py-0.5 rounded-full flex items-center gap-1 z-20">
                      <Check className="h-3 w-3 stroke-[3]" />
                      <span>Active</span>
                    </span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 opacity-80" />
                </div>

                {/* Info and action */}
                <div className="p-5 space-y-3 text-left">
                  <div>
                    <h4 className="text-xs font-bold text-[#f7e7b4] uppercase font-serif-lux">{t.name}</h4>
                    <p className="text-[10px] text-purple-200/50 leading-relaxed font-light mt-1">{t.desc}</p>
                  </div>
                  <button className="w-full py-2 bg-purple-950/60 hover:bg-[#d4af37]/20 border border-white/10 rounded-xl text-[9px] font-bold text-white transition-all">
                    {active ? "Theme Selected" : "Preview Theme"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Theme Preview Panel */}
        <div className="p-8 rounded-[24px] border border-white/5 bg-[#0e0a1a]/60 backdrop-blur-sm max-w-4xl mx-auto space-y-6 animate-fade-in text-left">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <div>
              <span className="text-[9px] uppercase font-bold text-[#d4af37] tracking-widest">Selected Style Panel</span>
              <h3 className="text-xl font-bold font-serif-lux text-[#f7e7b4]">{themes[activeTheme].name} Preview</h3>
            </div>
            <button 
              onClick={() => alert(`Applied ${themes[activeTheme].name} to Priya & Chandru registry campaign!`)}
              className="bg-gold-gradient text-purple-950 font-bold px-5 py-2.5 rounded-xl text-xs shadow-md shadow-[#d4af37]/10 transition-all hover:scale-105 border-0 cursor-pointer"
            >
              Apply Theme to Campaign
            </button>
          </div>

          {/* Simulated Page Frame */}
          <div className={`p-6 md:p-8 rounded-[20px] border-2 shadow-2xl relative transition-all duration-500 overflow-hidden ${themes[activeTheme].bgClass}`}>
            
            {/* Ambient visual overlay based on color accent */}
            <div className="absolute inset-0 bg-black/40 z-0" />

            <div className="relative z-10 flex flex-col md:flex-row justify-between gap-6 items-center">
              
              {/* Couple Card */}
              <div className="bg-black/60 p-4 rounded-xl border border-white/5 space-y-3 shrink-0 text-center w-40">
                <div className="w-16 h-16 rounded-full overflow-hidden relative mx-auto border border-white/10">
                  <Image src="/wedding_couple.png" alt="Couple" fill className="object-cover" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold font-serif-lux text-[#f7e7b4]">Priya &amp; Chandru</p>
                  <p className="text-[8px] text-purple-200/50">July 25, 2026</p>
                </div>
              </div>

              {/* Guest Blessing Log */}
              <div className="flex-1 space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-purple-950 flex items-center justify-center font-bold text-xs">
                    R
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">Ramanathan S</h4>
                    <span className="text-[8px] text-purple-200/40 uppercase">Hometown: Madurai</span>
                  </div>
                </div>

                <p className="text-xs text-purple-200/70 italic font-light">
                  "Wishing you both a wonderful journey as you build your new life together! Namaste."
                </p>

                {/* Audio voice message controller simulated */}
                <div className="flex items-center space-x-3 bg-black/40 p-2.5 rounded-xl border border-white/5">
                  <button className="w-6 h-6 rounded-full bg-[#d4af37] text-purple-950 flex items-center justify-center font-bold text-[10px] border-0 cursor-pointer">
                    ▶
                  </button>
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="w-1/3 h-full bg-[#d4af37]" />
                  </div>
                  <span className="text-[8px] text-purple-300 font-mono">0:14 / 0:42</span>
                </div>
              </div>

              {/* Transaction & QR placeholder */}
              <div className="bg-black/60 p-4 rounded-xl border border-white/5 text-center shrink-0 w-36 space-y-3">
                <span className="text-[8px] uppercase font-bold text-purple-300">Transaction log</span>
                <p className="text-xl font-bold text-emerald-400">₹5,000</p>
                <div className="w-14 h-14 bg-white p-1 mx-auto rounded border border-white/10">
                  <QrCode className="w-full h-full text-black" />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          TESTIMONIALS SLIDER
          ====================================================== */}
      <section className="max-w-4xl mx-auto px-6 py-20 relative z-10 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-serif-lux">Customer Reviews</h2>
          <p className="text-xs text-purple-200/40">Feedback submitted by hosts and wedding planners</p>
        </div>

        <div className="glass-card p-8 border-white/5 space-y-6 relative">
          <div className="flex text-[#d4af37] gap-0.5 justify-center">
            <Star className="h-4 w-4 fill-[#d4af37]" />
            <Star className="h-4 w-4 fill-[#d4af37]" />
            <Star className="h-4 w-4 fill-[#d4af37]" />
            <Star className="h-4 w-4 fill-[#d4af37]" />
            <Star className="h-4 w-4 fill-[#d4af37]" />
          </div>
          <p className="text-xs md:text-sm text-purple-200/80 leading-relaxed font-light max-w-xl mx-auto text-center italic">
            "{testimonials[activeTestimonial].review}"
          </p>
          <div className="text-center space-y-1">
            <h4 className="text-xs font-bold text-white">{testimonials[activeTestimonial].name}</h4>
            <p className="text-[10px] text-purple-200/40 uppercase font-semibold">{testimonials[activeTestimonial].loc}</p>
          </div>
        </div>

        <div className="flex justify-center space-x-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTestimonial(idx)}
              className={`w-2.5 h-2.5 rounded-full cursor-pointer transition-all border-0 ${
                activeTestimonial === idx ? "bg-[#d4af37] w-6" : "bg-purple-950"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ======================================================
          WEDDING MOMENTS GALLERY (Fully Populated Grid)
          ====================================================== */}
      <section id="gallery" className="max-w-6xl mx-auto px-6 py-20 relative z-10 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-serif-lux">Wedding Moments Gallery</h2>
          <p className="text-xs text-purple-200/40">Visual grid detailing LED screens, registers, and guest entries</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryItems.map((img, idx) => (
            <div 
              key={idx} 
              className={`${img.height} rounded-[20px] bg-purple-950/20 border border-white/5 relative overflow-hidden group hover:border-[#d4af37]/35 transition-all shadow-xl`}
            >
              <Image 
                src={img.img} 
                alt={img.title} 
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 25vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07030e] via-black/20 to-transparent z-10 opacity-90" />
              <div className="absolute bottom-4 left-4 right-4 z-20 space-y-1 text-left">
                <h4 className="text-xs font-bold tracking-widest text-[#f7e7b4] uppercase font-serif-lux">
                  {img.title}
                </h4>
                <p className="text-[10px] text-purple-200/60 font-light">{img.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ======================================================
          BENEFITS SECTION
          ====================================================== */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="w-full h-80 rounded-3xl bg-purple-950/20 border border-white/5 flex items-center justify-center text-xs text-purple-300/40 uppercase tracking-widest font-semibold relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-950/40 to-black z-0" />
          <span className="relative z-10">Benefits Illustration</span>
        </div>

        <div className="space-y-8 text-left">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-serif-lux">Platform Benefits</h2>
            <p className="text-xs text-purple-200/40 font-light">Why families prefer digital logs over legacy books</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "AI Voice Entry translation",
              "Faster counter check-ins",
              "Paperless eco-friendly registry",
              "Secure instant QR payments",
              "Dynamic WhatsApp billing slips",
              "Live venue displays scrolls",
              "Digital Memory Book backups"
            ].map((ben, idx) => (
              <div key={idx} className="flex items-center space-x-2 text-xs text-purple-200/80">
                <Check className="h-4 w-4 text-[#d4af37]" />
                <span>{ben}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================
          FAQ SECTION (10 Accordions)
          ====================================================== */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-20 relative z-10 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold font-serif-lux">Frequently Asked Questions</h2>
          <p className="text-xs text-purple-200/40">Everything you need to know about the platform operation</p>
        </div>

        <div className="space-y-4 max-w-3xl mx-auto">
          {faqItems.map((item, idx) => {
            const open = expandedFaq === idx;
            return (
              <div key={idx} className="glass-card border-white/5 overflow-hidden transition-all duration-200">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex justify-between items-center text-xs font-semibold text-white border-0 bg-transparent cursor-pointer focus:outline-none"
                >
                  <span>{item.q}</span>
                  <ChevronDown className={`h-4.5 w-4.5 text-purple-300/40 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                </button>
                {open && (
                  <div className="px-5 pb-5 text-xs text-purple-200/50 leading-relaxed font-light border-t border-white/5 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ======================================================
          CALL TO ACTION (Large Purple Gradient Banner)
          ====================================================== */}
      <section id="cta" className="max-w-6xl mx-auto px-6 py-12 relative z-10 no-print">
        <div className="p-12 rounded-3xl bg-gradient-to-br from-purple-900 to-black border border-[#d4af37]/20 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-[#8b5cf6]/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="space-y-4 max-w-2xl mx-auto relative z-10">
            <h2 className="text-3xl md:text-5xl font-extrabold font-serif-lux tracking-tight leading-tight text-white">
              Ready to Make Every <br />
              <span className="text-gold-gradient">Blessing Count?</span>
            </h2>
            <p className="text-xs text-purple-200/60 max-w-lg mx-auto leading-relaxed">
              Book a live demonstration or contact our support team to prepare the registry configs for your wedding.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <button className="bg-gold-gradient text-purple-950 font-bold px-8 py-3.5 rounded-xl text-xs cursor-pointer border-0 hover:opacity-90 transition-all">
              Book Free Demo
            </button>
            <button className="bg-transparent border border-white/10 text-white hover:bg-white/5 font-bold px-8 py-3.5 rounded-xl text-xs cursor-pointer transition-all">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      {/* ======================================================
          FOOTER (4 Columns)
          ====================================================== */}
      <footer className="border-t border-white/5 bg-black/40 py-16 px-6 relative z-10 no-print">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-10 text-xs">
          <div className="col-span-2 space-y-4 text-left">
            <div className="flex items-center space-x-2.5">
              <Heart className="h-5 w-5 text-[#d4af37] fill-[#d4af37]" />
              <span className="font-serif-lux text-lg font-bold tracking-widest text-gold-gradient">
                SMART MOYI
              </span>
            </div>
            <p className="text-[11px] text-purple-200/40 max-w-xs leading-relaxed font-light">
              AI-powered Wedding Contribution Management Platform designed to collect, display, and preserve guest contributions.
            </p>
          </div>

          <div className="space-y-3 text-left">
            <h4 className="text-[10px] uppercase font-bold text-[#f7e7b4] tracking-widest">Company</h4>
            <ul className="space-y-2 text-purple-200/50 font-light">
              <li><a href="#" className="hover:text-white transition-all">About</a></li>
              <li><a href="#" className="hover:text-white transition-all">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-all">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-all">Privacy Policy</a></li>
            </ul>
          </div>

          <div className="space-y-3 text-left">
            <h4 className="text-[10px] uppercase font-bold text-[#f7e7b4] tracking-widest">Products</h4>
            <ul className="space-y-2 text-purple-200/50 font-light">
              <li><a href="#" className="hover:text-white transition-all">AI Voice Entry</a></li>
              <li><a href="#" className="hover:text-white transition-all">QR Payment</a></li>
              <li><a href="#" className="hover:text-white transition-all">Memory Book</a></li>
              <li><a href="#" className="hover:text-white transition-all">Live Display</a></li>
            </ul>
          </div>

          <div className="space-y-3 text-left">
            <h4 className="text-[10px] uppercase font-bold text-[#f7e7b4] tracking-widest">Social</h4>
            <ul className="space-y-2 text-purple-200/50 font-light">
              <li><a href="#" className="hover:text-white transition-all">Facebook</a></li>
              <li><a href="#" className="hover:text-white transition-all">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-all">YouTube</a></li>
              <li><a href="#" className="hover:text-white transition-all">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] text-purple-300/30 gap-4">
          <span>&copy; 2026 SMART MOYI Enterprise. All rights reserved.</span>
          <span>Powered by SMART MOYI Node Service</span>
        </div>
      </footer>

    </div>
  );
}
