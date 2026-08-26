"use client";

import React, { useState, useEffect } from "react";
import { 
  Plus, 
  Trash2, 
  X, 
  MessageCircle, 
  Mail, 
  Smartphone, 
  UserCheck 
} from "lucide-react";

type Recipient = {
  id?: string;
  fullName: string;
  role: string;
  relationship: string;
  mobileNo: string;
  whatsappNo: string;
  email: string;
  prefLanguage: string;
  whatsappActive: boolean;
  smsActive: boolean;
  emailActive: boolean;
  pushActive: boolean;
  enabled: boolean;
};

const BACKEND_URL = "http://localhost:5000";

export default function NotificationSettingsPage() {
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [fullName, setFullName] = useState("");
  const [relationship, setRelationship] = useState("Father");
  const [mobileNo, setMobileNo] = useState("");
  const [whatsappNo, setWhatsappNo] = useState("");
  const [email, setEmail] = useState("");
  const [prefLanguage, setPrefLanguage] = useState("English");
  const [whatsappActive, setWhatsappActive] = useState(true);
  const [smsActive, setSmsActive] = useState(true);
  const [emailActive, setEmailActive] = useState(true);
  const [pushActive, setPushActive] = useState(true);

  const fetchRecipients = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/notifications/settings`);
      const data = await res.json();
      setRecipients(data.recipients || []);
    } catch (err) {
      console.error("Error loading recipients:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipients();
  }, []);

  const handleAddRecipient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !mobileNo) return;

    try {
      const res = await fetch(`${BACKEND_URL}/api/notifications/settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          role: relationship,
          relationship,
          mobileNo,
          whatsappNo: whatsappNo || mobileNo,
          email,
          prefLanguage,
          whatsappActive,
          smsActive,
          emailActive,
          pushActive,
          enabled: true,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setFullName("");
        setMobileNo("");
        setWhatsappNo("");
        setEmail("");
        setPrefLanguage("English");
        setIsAdding(false);
        fetchRecipients();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteRecipient = async (id: string) => {
    if (!confirm("Are you sure you want to remove this notification recipient?")) return;
    try {
      const res = await fetch(`${BACKEND_URL}/api/notifications/settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "delete" }),
      });
      const data = await res.json();
      if (data.success) {
        fetchRecipients();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleChannel = async (recipient: Recipient, channel: "whatsapp" | "sms" | "email" | "push" | "enabled") => {
    if (!recipient.id) return;
    
    const updatedPayload = { ...recipient };
    if (channel === "whatsapp") updatedPayload.whatsappActive = !recipient.whatsappActive;
    else if (channel === "sms") updatedPayload.smsActive = !recipient.smsActive;
    else if (channel === "email") updatedPayload.emailActive = !recipient.emailActive;
    else if (channel === "push") updatedPayload.pushActive = !recipient.pushActive;
    else if (channel === "enabled") updatedPayload.enabled = !recipient.enabled;

    try {
      const res = await fetch(`${BACKEND_URL}/api/notifications/settings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedPayload),
      });
      const data = await res.json();
      if (data.success) {
        setRecipients(prev => prev.map(r => r.id === recipient.id ? data.recipient : r));
        fetchRecipients();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Payment Notification Settings</h1>
          <p className="text-sm text-purple-200/50">Manage family recipients and active delivery channels</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="bg-gold-gradient text-purple-950 font-bold px-4 py-2.5 rounded-xl shadow-lg hover:scale-105 transition-all text-xs flex items-center gap-1.5 cursor-pointer border-0"
        >
          {isAdding ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{isAdding ? "Close Form" : "Add Recipient"}</span>
        </button>
      </div>

      {/* Form */}
      {isAdding && (
        <form onSubmit={handleAddRecipient} className="glass-card p-6 border-[#d4af37]/30 max-w-2xl">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
            <UserCheck className="h-4 w-4 text-[#d4af37]" />
            <span>Configure New Recipient</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Full Name *</label>
              <input 
                type="text" 
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="E.g., Ramanathan"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-[#d4af37]/50"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Relationship / Role</label>
              <select 
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                className="w-full bg-[#170e30] border border-white/10 rounded-xl px-4 py-3 text-xs text-purple-200 focus:outline-none"
              >
                <option value="Bride Father">Bride Father</option>
                <option value="Bride Brother">Bride Brother</option>
                <option value="Groom Father">Groom Father</option>
                <option value="Groom Brother">Groom Brother</option>
                <option value="Family Accountant">Family Accountant</option>
                <option value="Wedding Organizer">Wedding Organizer</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Mobile Number *</label>
              <input 
                type="tel" 
                required
                value={mobileNo}
                onChange={(e) => setMobileNo(e.target.value)}
                placeholder="E.g., +91 9876543210"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-[#d4af37]/50"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">WhatsApp Number</label>
              <input 
                type="tel" 
                value={whatsappNo}
                onChange={(e) => setOriginalWhatsappNo(e.target.value)}
                placeholder="Same as mobile if blank"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-purple-300/30 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E.g., father@example.com"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-purple-300/30 focus:outline-none focus:border-[#d4af37]/50"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Preferred Language</label>
              <select 
                value={prefLanguage}
                onChange={(e) => setPrefLanguage(e.target.value)}
                className="w-full bg-[#170e30] border border-white/10 rounded-xl px-4 py-3 text-xs text-purple-200 focus:outline-none"
              >
                <option value="English">English</option>
                <option value="Tamil">Tamil (தமிழ்)</option>
                <option value="Hindi">Hindi (हिंदी)</option>
              </select>
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 mb-6">
            <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-3">Enable Channels</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <label className="flex items-center space-x-2 text-xs text-purple-200 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={whatsappActive}
                  onChange={(e) => setWhatsappActive(e.target.checked)}
                  className="rounded border-white/10 bg-purple-950 text-[#d4af37] focus:ring-0" 
                />
                <span>WhatsApp</span>
              </label>

              <label className="flex items-center space-x-2 text-xs text-purple-200 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={smsActive}
                  onChange={(e) => setSmsActive(e.target.checked)}
                  className="rounded border-white/10 bg-purple-950 text-[#d4af37] focus:ring-0" 
                />
                <span>SMS</span>
              </label>

              <label className="flex items-center space-x-2 text-xs text-purple-200 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={emailActive}
                  onChange={(e) => setEmailActive(e.target.checked)}
                  className="rounded border-white/10 bg-purple-950 text-[#d4af37] focus:ring-0" 
                />
                <span>Email</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 justify-end">
            <button 
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 border border-white/5 rounded-xl hover:bg-white/5 text-xs font-semibold text-purple-200 cursor-pointer"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="bg-gold-gradient text-purple-950 font-bold px-6 py-2 rounded-xl text-xs cursor-pointer border-0"
            >
              Save Recipient
            </button>
          </div>
        </form>
      )}

      {/* Recipient Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {recipients.map((r) => (
          <div key={r.id} className={`glass-card p-6 border-white/5 flex flex-col justify-between relative overflow-hidden ${!r.enabled ? "opacity-50" : ""}`}>
            <div className="absolute top-4 right-4 flex items-center space-x-2">
              <button 
                onClick={() => handleToggleChannel(r, "enabled")}
                className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full cursor-pointer border-0 ${
                  r.enabled ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-purple-950 text-purple-400 border border-white/5"
                }`}
              >
                {r.enabled ? "Enabled" : "Disabled"}
              </button>
              <button 
                onClick={() => handleDeleteRecipient(r.id!)}
                className="p-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/10 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>

            <div>
              <div className="mb-4">
                <h3 className="text-lg font-bold text-white font-serif-lux">{r.fullName}</h3>
                <span className="text-[10px] text-[#f7e7b4] uppercase tracking-wider">{r.role} ({r.prefLanguage})</span>
              </div>

              <div className="space-y-1.5 text-xs text-purple-200/70 mb-6 font-sans">
                <p>Mobile: <span className="text-white">{r.mobileNo}</span></p>
                {r.email && <p>Email: <span className="text-white">{r.email}</span></p>}
              </div>
            </div>

            <div className="border-t border-white/5 pt-4">
              <p className="text-[9px] uppercase font-bold text-purple-300/40 mb-2">Notification Delivery Channels</p>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleToggleChannel(r, "whatsapp")}
                  className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-bold border cursor-pointer transition-all ${
                    r.whatsappActive 
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                      : "bg-purple-950/20 border-white/5 text-purple-300/30"
                  }`}
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </button>

                <button 
                  onClick={() => handleToggleChannel(r, "sms")}
                  className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-bold border cursor-pointer transition-all ${
                    r.smsActive 
                      ? "bg-blue-500/10 border-blue-500/30 text-blue-400" 
                      : "bg-purple-950/20 border-white/5 text-purple-300/30"
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>SMS</span>
                </button>

                <button 
                  onClick={() => handleToggleChannel(r, "email")}
                  className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg text-[10px] font-bold border cursor-pointer transition-all ${
                    r.emailActive 
                      ? "bg-purple-500/20 border-purple-500/30 text-purple-300" 
                      : "bg-purple-950/20 border-white/5 text-purple-300/30"
                  }`}
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </button>
              </div>
            </div>
          </div>
        ))}

        {!isLoading && recipients.length === 0 && (
          <div className="glass-card p-12 border-white/5 text-center col-span-2 text-purple-300/40 text-sm">
            No recipients configured. Add representatives to start sending automated payment notifications.
          </div>
        )}
      </div>
    </div>
  );

  function setOriginalWhatsappNo(val: string) {
    setWhatsappNo(val);
  }
}
