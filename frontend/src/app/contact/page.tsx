"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Heart, 
  MapPin, 
  Phone, 
  Mail, 
  MessageSquare, 
  Send, 
  RotateCcw, 
  Check, 
  Clock, 
  Compass, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  ArrowRight, 
  PhoneCall, 
  Sparkles, 
  LogOut, 
  ChevronDown, 
  ChevronUp,
  X,
  Menu
} from "lucide-react";

export default function ContactPage() {
  // Mobile Nav Toggle
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Guest");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [subject, setSubject] = useState("General Enquiry");
  const [message, setMessage] = useState("");
  
  // Submit Feedback States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  // FAQ Accordion State
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useEffect(() => {
    // Check Auth cookie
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

    // Scroll listener
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    document.cookie = "auth-token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    setIsLoggedIn(false);
    setShowLogoutConfirm(false);
    window.location.reload();
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setPhone("");
    setAddress("");
    setSubject("General Enquiry");
    setMessage("");
    setValidationError(null);
    setSubmitSuccess(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setSubmitSuccess(false);

    // Validations
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setValidationError("Please fill out all required fields marked with *");
      return;
    }

    // Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setValidationError("Please enter a valid email address");
      return;
    }

    // Phone format check (must be numeric digits, minimum 10)
    const numericPhone = phone.replace(/[^0-9]/g, "");
    if (numericPhone.length < 10) {
      setValidationError("Please enter a valid phone number (minimum 10 digits)");
      return;
    }

    // Simulate submission
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setAddress("");
      setMessage("");
    }, 1500);
  };

  const contactFaqs = [
    { q: "How quickly do you respond?", a: "Our support representatives typically respond within 2 to 4 hours for WhatsApp and Telegram enquiries, and within 24 hours for email enquiries." },
    { q: "Can I schedule a live coordinator demo?", a: "Yes, click on 'Book Demo' to schedule a live web demonstration of our manual registers, live cast feeds, and thermal printing hardware setups." },
    { q: "Do you support custom Meta WhatsApp gateways?", a: "Yes, our Royal Memory tier allows linking your custom WhatsApp business API number to dispatch customized blessings receipts." },
    { q: "Do you provide onsite physical setup coordinators?", a: "Yes, we provide onsite installation support and accounting coordinators for grand wedding events under our custom enterprise contracts." }
  ];

  return (
    <div className="min-h-screen bg-[#07030e] text-white font-sans selection:bg-[#d4af37]/30 selection:text-white relative">
      
      {/* BACKGROUND DECORATIVE AURA */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-[#8b5cf6]/5 to-transparent pointer-events-none z-0" />
      <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* ======================================================
          HEADER (Dynamic Sticky Navbar)
          ====================================================== */}
      <header className={`sticky top-0 z-50 transition-all duration-300 no-print ${
        scrolled 
          ? "bg-[#07030e]/95 backdrop-blur-md border-b border-white/5" 
          : "bg-transparent border-b border-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/user/home" className="flex items-center space-x-2.5 group">
            <Heart className="h-6 w-6 text-[#d4af37] fill-[#d4af37] transition-transform group-hover:scale-110" />
            <span className="font-serif-lux text-xl font-bold tracking-widest text-gold-gradient">
              SMART MOYI
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8 text-xs font-semibold text-purple-200/75">
            <Link href="/user/home" className="hover:text-white transition-all">Home</Link>
            <Link href="/user/home#about" className="hover:text-white transition-all">About Us</Link>
            <Link href="/user/home#features" className="hover:text-white transition-all">Solutions</Link>
            <Link href="/user/home#packages" className="hover:text-white transition-all">Packages</Link>
            <Link href="/user/home#gallery" className="hover:text-white transition-all">Gallery</Link>
            <Link href="/contact" className="text-white border-b border-[#d4af37] pb-1 transition-all">Contact</Link>
          </nav>

          <div className="hidden md:flex items-center space-x-5">
            {isLoggedIn ? (
              <>
                <Link href="/user/projects" className="text-xs font-bold text-[#f7e7b4] flex items-center gap-1 hover:underline">
                  <span>My Workspace</span>
                  <Sparkles className="h-3.5 w-3.5" />
                </Link>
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
                <Link href="/login" className="text-xs font-bold text-[#f7e7b4] hover:underline">Sign In</Link>
                <a href="#cta" className="bg-gold-gradient text-purple-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-[#d4af37]/10 hover:opacity-90 transition-all">
                  <span>Book Demo</span>
                  <PhoneCall className="h-3.5 w-3.5" />
                </a>
              </>
            )}
          </div>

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
            <Link href="/user/home" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">Home</Link>
            <Link href="/user/home#about" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">About Us</Link>
            <Link href="/user/home#features" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">Solutions</Link>
            <Link href="/user/home#packages" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">Packages</Link>
            <Link href="/user/home#gallery" onClick={() => setMobileMenuOpen(false)} className="text-purple-200">Gallery</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className="text-[#f7e7b4]">Contact</Link>
            <hr className="border-white/5 my-2" />
            {isLoggedIn ? (
              <>
                <Link href="/user/projects" onClick={() => setMobileMenuOpen(false)} className="text-[#f7e7b4]">My Workspace</Link>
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
                <a href="/user/home#cta" onClick={() => setMobileMenuOpen(false)} className="bg-gold-gradient text-purple-950 font-bold py-3 rounded-xl text-center flex items-center justify-center gap-2">
                  <span>Book Demo</span>
                  <PhoneCall className="h-4 w-4" />
                </a>
              </>
            )}
          </div>
        )}
      </header>

      {/* Logout confirmation overlay */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-[#07030e] border border-red-500/20 p-8 rounded-3xl max-w-sm w-full text-center space-y-6">
            <div className="w-12 h-12 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-400 border border-red-500/20">
              <LogOut className="h-6 w-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-white font-serif-lux">Confirm Sign Out</h3>
              <p className="text-xs text-purple-200/50">Are you sure you want to log out of your workspace?</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 py-3 rounded-xl bg-purple-950/40 hover:bg-purple-950/60 border border-white/5 text-xs text-purple-200 font-semibold cursor-pointer">
                Cancel
              </button>
              <button onClick={handleLogout} className="flex-1 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold border-0 cursor-pointer">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================
          HERO SECTION
          ====================================================== */}
      <section className="max-w-4xl mx-auto px-6 pt-16 pb-12 text-center space-y-6 relative z-10">
        <h1 className="text-4xl md:text-5xl font-extrabold font-serif-lux text-white tracking-tight">
          Contact <span className="text-gold-gradient">SMART MOYI</span>
        </h1>
        <p className="text-sm md:text-base text-purple-200/60 max-w-2xl mx-auto leading-relaxed font-light">
          We're here to help you make every blessing count. Get in touch with us for demos, support, partnerships, or any wedding registry enquiries.
        </p>
        <hr className="w-20 border-[#d4af37]/35 mx-auto" />
      </section>

      {/* ======================================================
          FORM & INFO GRID
          ====================================================== */}
      <section className="max-w-6xl mx-auto px-6 py-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Left Column - Contact Form */}
        <div className="bg-[#140f23]/60 backdrop-blur-md border border-white/5 rounded-[24px] p-8 md:p-10 shadow-2xl space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold font-serif-lux text-[#f7e7b4]">Submit an Enquiry</h2>
            <p className="text-xs text-purple-200/40">Our coordinators will follow up shortly</p>
          </div>

          {validationError && (
            <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-300 text-xs">
              {validationError}
            </div>
          )}

          {submitSuccess && (
            <div className="p-5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-300 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold">
                <Check className="h-4.5 w-4.5" />
                <span>Enquiry Sent Successfully!</span>
              </div>
              <p className="text-[11px] font-light">Thank you. Your details have been received, and a coordinator will contact you via phone or email shortly.</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-purple-300/60 font-bold mb-1.5">Full Name *</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ramanathan Swamy"
                  className="w-full bg-purple-950/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-purple-300/20 focus:outline-none focus:border-[#d4af37]/40 transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-purple-300/60 font-bold mb-1.5">Email Address *</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rama@gmail.com"
                  className="w-full bg-purple-950/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-purple-300/20 focus:outline-none focus:border-[#d4af37]/40 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-purple-300/60 font-bold mb-1.5">Phone Number *</label>
                <input 
                  type="text" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-purple-950/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-purple-300/20 focus:outline-none focus:border-[#d4af37]/40 transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-purple-300/60 font-bold mb-1.5">Address</label>
                <input 
                  type="text" 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Madurai, Tamil Nadu"
                  className="w-full bg-purple-950/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-purple-300/20 focus:outline-none focus:border-[#d4af37]/40 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-purple-300/60 font-bold mb-1.5">Enquiry Subject</label>
              <select 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#140f23] border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/40 transition-colors"
              >
                <option value="General Enquiry">General Enquiry</option>
                <option value="Schedule Demo">Schedule Demo</option>
                <option value="Onsite Accountant Setup">Onsite Accountant Setup</option>
                <option value="Partnership / Reseller">Partnership / Reseller</option>
                <option value="Technical Support">Technical Support</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-purple-300/60 font-bold mb-1.5">Message / Enquiry *</label>
              <textarea 
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Details about your wedding date, venue, and package requirements..."
                className="w-full bg-purple-950/20 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-purple-300/20 focus:outline-none focus:border-[#d4af37]/40 transition-colors"
              />
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 bg-gold-gradient text-purple-950 font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all hover:opacity-90 border-0 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{isSubmitting ? "Sending..." : "Send Enquiry"}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-3.5 rounded-xl border border-white/10 bg-purple-950/20 hover:bg-purple-950/50 text-xs font-semibold text-purple-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right Column - Contact Details */}
        <div className="space-y-6 text-left">
          
          {/* Grid of contact details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="bg-[#140f23]/40 border border-white/5 p-5 rounded-2xl space-y-2 hover:border-[#d4af37]/35 transition-all">
              <div className="w-9 h-9 bg-purple-950/50 rounded-xl flex items-center justify-center border border-white/5">
                <MapPin className="h-4.5 w-4.5 text-[#d4af37]" />
              </div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Office Address</h3>
              <p className="text-[11px] text-purple-200/50 font-light leading-relaxed">
                SMART MOYI Headquarters,<br />
                MG Road Central Building,<br />
                Bangalore, KA - 560001
              </p>
            </div>

            <div className="bg-[#140f23]/40 border border-white/5 p-5 rounded-2xl space-y-2 hover:border-[#d4af37]/35 transition-all">
              <div className="w-9 h-9 bg-purple-950/50 rounded-xl flex items-center justify-center border border-white/5">
                <Phone className="h-4.5 w-4.5 text-[#d4af37]" />
              </div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Phone Number</h3>
              <p className="text-[11px] text-purple-200/50 font-light">Direct phone lines:</p>
              <a href="tel:+919876543210" className="text-xs font-bold text-[#f7e7b4] hover:underline block">
                +91 98765 43210
              </a>
            </div>

            <div className="bg-[#140f23]/40 border border-white/5 p-5 rounded-2xl space-y-2 hover:border-[#d4af37]/35 transition-all">
              <div className="w-9 h-9 bg-purple-950/50 rounded-xl flex items-center justify-center border border-white/5">
                <Mail className="h-4.5 w-4.5 text-[#d4af37]" />
              </div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Email Address</h3>
              <p className="text-[11px] text-purple-200/50 font-light">Enquiries, updates &amp; logs:</p>
              <a href="mailto:info@smartmoyi.com" className="text-xs font-bold text-[#f7e7b4] hover:underline block">
                info@smartmoyi.com
              </a>
            </div>

            <div className="bg-[#140f23]/40 border border-white/5 p-5 rounded-2xl space-y-2 hover:border-[#d4af37]/35 transition-all">
              <div className="w-9 h-9 bg-purple-950/50 rounded-xl flex items-center justify-center border border-white/5">
                <Clock className="h-4.5 w-4.5 text-[#d4af37]" />
              </div>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider">Business Hours</h3>
              <p className="text-[11px] text-purple-200/50 font-light leading-relaxed">
                Mon – Fri: 9:00 AM – 6:00 PM<br />
                Sat: 10:00 AM – 4:00 PM<br />
                Sun: Closed (Support Active)
              </p>
            </div>
          </div>

          {/* WhatsApp Support Card */}
          <div className="bg-gradient-to-r from-emerald-950/30 to-[#140f23]/60 border border-emerald-500/20 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-emerald-400 font-serif-lux">Need Immediate Help?</h3>
              <p className="text-xs text-purple-200/50">Chat directly on WhatsApp with our coordinators.</p>
            </div>
            <a 
              href="https://wa.me/919876543210" 
              target="_blank" 
              rel="noreferrer" 
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer border-0"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Telegram Support Card */}
          <div className="bg-gradient-to-r from-sky-950/30 to-[#140f23]/60 border border-sky-500/20 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-sky-400 font-serif-lux">Join Our Telegram</h3>
              <p className="text-xs text-purple-200/50">Access releases, feature logs, and user communities.</p>
            </div>
            <a 
              href="https://t.me/smartmoyi" 
              target="_blank" 
              rel="noreferrer" 
              className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-all cursor-pointer border-0"
            >
              <Compass className="h-4 w-4" />
              <span>Open Telegram</span>
            </a>
          </div>

        </div>
      </section>

      {/* ======================================================
          MAP SECTION
          ====================================================== */}
      <section className="max-w-6xl mx-auto px-6 py-8 relative z-10 space-y-6 text-left">
        <h2 className="text-xl font-bold font-serif-lux text-[#f7e7b4]">Office Location</h2>
        <div className="w-full h-80 rounded-[24px] overflow-hidden border border-white/5 shadow-2xl relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.9676735626245!2d77.61111627586616!3d12.97390971482498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x35043bf7e21a2c35%3A0x6007e0c8ed2963c5!2sMG%20Road%20Central%20Building!5e0!3m2!1sen!2sin!4v1689999999999!5m2!1sen!2sin" 
            className="w-full h-full border-0 filter invert brightness-90 contrast-125" 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      {/* ======================================================
          FAQ ACCORDIONS SECTION
          ====================================================== */}
      <section className="max-w-4xl mx-auto px-6 py-12 relative z-10 space-y-8 text-left">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold font-serif-lux text-white">Contact FAQs</h2>
          <p className="text-xs text-purple-200/40">Got quick questions? We have answers.</p>
        </div>

        <div className="space-y-4">
          {contactFaqs.map((faq, idx) => {
            const open = expandedFaq === idx;
            return (
              <div 
                key={idx} 
                className="bg-[#140f23]/40 border border-white/5 rounded-2xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setExpandedFaq(open ? null : idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-[#f7e7b4] text-xs font-semibold hover:text-white cursor-pointer border-0 bg-transparent text-left"
                >
                  <span>{faq.q}</span>
                  {open ? <ChevronUp className="h-4 w-4 text-[#d4af37]" /> : <ChevronDown className="h-4 w-4 text-purple-400" />}
                </button>
                
                {open && (
                  <div className="px-6 pb-5 pt-1 text-[11px] text-purple-200/60 leading-relaxed font-light border-t border-white/5 animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ======================================================
          SOCIAL CONNECTIONS SECTION
          ====================================================== */}
      <section className="max-w-5xl mx-auto px-6 py-8 relative z-10 space-y-6 text-center">
        <h2 className="text-lg font-bold font-serif-lux text-[#f7e7b4] uppercase tracking-widest">Connect With Us</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            { icon: <Facebook className="h-4 w-4" />, name: "Facebook", link: "https://facebook.com" },
            { icon: <Instagram className="h-4 w-4" />, name: "Instagram", link: "https://instagram.com" },
            { icon: <Linkedin className="h-4 w-4" />, name: "LinkedIn", link: "https://linkedin.com" },
            { icon: <Youtube className="h-4 w-4" />, name: "YouTube", link: "https://youtube.com" }
          ].map((soc, idx) => (
            <a 
              key={idx}
              href={soc.link}
              target="_blank"
              rel="noreferrer"
              className="bg-purple-950/20 border border-white/5 px-5 py-3 rounded-xl text-xs font-semibold text-purple-200 hover:text-[#f7e7b4] hover:border-[#d4af37]/35 transition-all flex items-center gap-2"
            >
              {soc.icon}
              <span>{soc.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ======================================================
          CTA BANNER
          ====================================================== */}
      <section className="max-w-5xl mx-auto px-6 py-12 relative z-10">
        <div className="bg-gradient-to-tr from-[#2b124c] to-[#140f23] border border-[#d4af37]/25 rounded-[32px] p-8 md:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-[#d4af37]/5 rounded-full blur-[80px] pointer-events-none" />
          
          <h2 className="text-2xl md:text-3xl font-bold font-serif-lux text-white">Ready to Experience SMART MOYI?</h2>
          <p className="text-xs text-purple-200/60 max-w-lg mx-auto font-light">Schedule a demonstration to review our manual receipt dispatch registers and scrolling venue LED configurations.</p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="/user/home#cta"
              className="bg-gold-gradient text-purple-950 font-bold px-6 py-3 rounded-xl text-xs flex items-center gap-1.5 shadow-md shadow-[#d4af37]/10 transition-all hover:scale-105 border-0 cursor-pointer"
            >
              <span>Book Demo</span>
              <PhoneCall className="h-3.5 w-3.5" />
            </a>
            <a 
              href="mailto:info@smartmoyi.com"
              className="border border-[#d4af37]/35 text-[#f7e7b4] hover:bg-[#d4af37]/10 font-bold px-6 py-3 rounded-xl text-xs transition-all flex items-center gap-1.5"
            >
              <span>Contact Support</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ======================================================
          FOOTER
          ====================================================== */}
      <footer className="border-t border-white/5 py-12 text-center text-xs text-purple-200/35 relative z-10 no-print bg-[#07030e]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-2.5">
            <Heart className="h-4.5 w-4.5 text-[#d4af37] fill-[#d4af37]" />
            <span className="font-serif-lux font-bold tracking-widest text-[#f7e7b4]">SMART MOYI</span>
          </div>
          <p>© 2026 SMART MOYI. All rights reserved. Tamil Nadu Wedding Registry Ledger Network.</p>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
