"use client";

import React, { useState, useEffect } from "react";
import { 
  Mic, 
  User, 
  MapPin, 
  Coins, 
  FileText, 
  Sparkles, 
  Volume2, 
  Check, 
  Plus, 
  Printer, 
  Camera, 
  AlertTriangle,
  Languages
} from "lucide-react";

const BACKEND_URL = "http://localhost:5000";

const SIMULATED_SPEECH = [
  {
    lang: "Tamil",
    text: "மதுரையிலிருந்து சண்முகம் பிள்ளை ஐந்தாயிரம் ரூபாய் வழங்கினார்",
    parsed: { name: "சண்முகம் பிள்ளை", village: "மதுரை", amount: 5000 }
  },
  {
    lang: "English",
    text: "Arunachalam from Karaikudi contributed two thousand five hundred rupees",
    parsed: { name: "Arunachalam K", village: "Karaikudi", amount: 2500 }
  }
];

export default function GuestEntriesPage() {
  const [activeTab, setActiveTab] = useState<"voice" | "manual">("voice");
  const [targetLang, setTargetLang] = useState("Tamil");

  const [guestName, setGuestName] = useState("");
  const [village, setVillage] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [notes, setNotes] = useState("");

  const [isRecording, setIsRecording] = useState(false);
  const [speechTranscript, setSpeechTranscript] = useState("");
  const [aiConfidence, setAiConfidence] = useState<number | null>(null);
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);

  const [savedContribution, setSavedContribution] = useState<any | null>(null);
  const [receiptType, setReceiptType] = useState<"thermal" | "pdf" | "digital">("digital");
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  useEffect(() => {
    if (guestName.length > 3) {
      const delayDebounce = setTimeout(async () => {
        try {
          const res = await fetch(`${BACKEND_URL}/api/contributions`);
          const data = await res.json();
          const list: any[] = data.contributions || [];
          const exists = list.find(c => c.guestName.toLowerCase().trim() === guestName.toLowerCase().trim());
          if (exists) {
            setDuplicateWarning(`Duplicate Alert: A guest named "${guestName}" already contributed ₹${exists.amount} from "${exists.village}".`);
          } else {
            setDuplicateWarning(null);
          }
        } catch (err) {
          console.error(err);
        }
      }, 500);
      return () => clearTimeout(delayDebounce);
    } else {
      setDuplicateWarning(null);
    }
  }, [guestName]);

  const handleOcrSimulation = () => {
    setGuestName("Meenakshi Ammal");
    setVillage("Tirunelveli");
    setAmount("3500");
    setPaymentMethod("QR");
    setNotes("OCR scanned from GPay screenshot receipt");
  };

  const handleSpeechSimulation = (item: typeof SIMULATED_SPEECH[0]) => {
    setIsRecording(true);
    setSpeechTranscript("Listening...");
    
    setTimeout(() => {
      setSpeechTranscript(item.text);
      setAiConfidence(96);
      setIsRecording(false);
      
      setGuestName(item.parsed.name);
      setVillage(item.parsed.village);
      setAmount(item.parsed.amount.toString());
      setPaymentMethod("Cash");
      setNotes(`AI speech parsed: "${item.text}"`);
    }, 2000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !amount) return;

    try {
      const res = await fetch(`${BACKEND_URL}/api/contributions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guestName,
          village,
          amount,
          paymentMethod,
          entryMode: activeTab === "voice" ? "AI_Voice" : "Manual",
          notes,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setSavedContribution(data.contribution);
        setIsSuccessModalOpen(true);
        setGuestName("");
        setVillage("");
        setAmount("");
        setNotes("");
        setSpeechTranscript("");
        setAiConfidence(null);
        setDuplicateWarning(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Guest Contribution Entry</h1>
        <p className="text-sm text-purple-200/50">Log Moi contributions using voice recognition or manual inputs</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/5 space-x-6">
        <button
          onClick={() => setActiveTab("voice")}
          className={`pb-4 text-sm font-semibold transition-all relative cursor-pointer border-0 bg-transparent ${
            activeTab === "voice" ? "text-[#d4af37]" : "text-purple-300/40 hover:text-white"
          }`}
        >
          {activeTab === "voice" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4af37]" />
          )}
          <span className="flex items-center gap-2">
            <Mic className="h-4 w-4" />
            AI Voice Entry
          </span>
        </button>

        <button
          onClick={() => setActiveTab("manual")}
          className={`pb-4 text-sm font-semibold transition-all relative cursor-pointer border-0 bg-transparent ${
            activeTab === "manual" ? "text-[#d4af37]" : "text-purple-300/40 hover:text-white"
          }`}
        >
          {activeTab === "manual" && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4af37]" />
          )}
          <span className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Manual Key Entry
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Core Logging Panel */}
        <div className="glass-card p-6 border-white/5 lg:col-span-2 space-y-6">
          {activeTab === "voice" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-[#d4af37]/5 border border-[#d4af37]/15 p-4 rounded-xl">
                <div className="flex items-center space-x-3 text-xs">
                  <Languages className="h-5 w-5 text-[#d4af37]" />
                  <div>
                    <span className="font-bold text-[#f7e7b4]">Auto Translation &amp; Storage Target</span>
                    <p className="text-[10px] text-purple-300/50">Convert Tamil/Tanglish/Hindi inputs into select target storage language</p>
                  </div>
                </div>
                
                <select 
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="bg-[#170e30] border border-white/10 rounded-lg px-3 py-1.5 text-xs text-purple-200 focus:outline-none"
                >
                  <option value="Tamil">Tamil (தமிழ்)</option>
                  <option value="English">English</option>
                  <option value="Hindi">Hindi (हिंदी)</option>
                </select>
              </div>

              {/* Speech Input Box */}
              <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-purple-950/20 border border-dashed border-purple-500/20 text-center relative overflow-hidden">
                {isRecording && (
                  <div className="absolute inset-0 bg-purple-500/5 backdrop-blur-[1px] flex flex-col justify-center items-center">
                    <div className="flex items-center space-x-1.5 mb-2">
                      <span className="w-1.5 h-6 bg-[#d4af37] animate-bounce [animation-delay:0.1s]" />
                      <span className="w-1.5 h-10 bg-[#d4af37] animate-bounce [animation-delay:0.3s]" />
                      <span className="w-1.5 h-4 bg-[#d4af37] animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-8 bg-[#d4af37] animate-bounce [animation-delay:0.4s]" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300">Speech recognition active...</span>
                  </div>
                )}
                
                <p className="text-xs text-purple-200/50 mb-4 max-w-sm">
                  Click a simulated phrase on the right to test how the AI processes voice recordings.
                </p>
                <div className="p-4 bg-purple-950 rounded-full border border-white/5 text-purple-300/40 cursor-pointer hover:text-white transition-all">
                  <Mic className="h-8 w-8" />
                </div>
              </div>

              {speechTranscript && (
                <div className="p-4 rounded-xl bg-purple-950/40 border border-white/5 space-y-2">
                  <p className="text-[10px] font-bold text-purple-300/50 uppercase">Parsed Audio Transcript</p>
                  <p className="text-sm font-medium text-white italic">"{speechTranscript}"</p>
                  {aiConfidence && (
                    <div className="flex items-center space-x-2 text-[10px] text-emerald-400">
                      <Check className="h-3.5 w-3.5" />
                      <span>AI Parse Confidence: {aiConfidence}%</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === "manual" && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-xs text-purple-200/60 font-semibold uppercase">Scan &amp; OCR Receipt Scans</span>
                <button 
                  type="button" 
                  onClick={handleOcrSimulation}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-purple-500/30 hover:bg-purple-950 bg-purple-950/40 text-[10px] font-semibold text-purple-300 cursor-pointer"
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>Simulate Receipt OCR Scan</span>
                </button>
              </div>
              <hr className="border-white/5" />
            </div>
          )}

          {/* Combined Save Form fields */}
          <form onSubmit={handleSave} className="space-y-4">
            {duplicateWarning && (
              <div className="flex items-start space-x-3 p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-300 text-xs">
                <AlertTriangle className="h-5 w-5 shrink-0" />
                <span>{duplicateWarning}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Guest Name *</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
                  <input 
                    type="text" 
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Guest Full Name"
                    className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Village / City</label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
                  <input 
                    type="text"
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder="E.g., Madurai"
                    className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Contribution Amount (₹) *</label>
                <div className="relative">
                  <Coins className="absolute left-3.5 top-3.5 h-4 w-4 text-[#d4af37]" />
                  <input 
                    type="number" 
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="E.g., 5000"
                    className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Payment Method</label>
                <select 
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full bg-[#170e30] border border-white/10 rounded-xl px-4 py-3.5 text-xs text-purple-200 focus:outline-none"
                >
                  <option value="Cash">Cash</option>
                  <option value="UPI">UPI Transfer</option>
                  <option value="QR">QR Code Scan</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Notes / Greetings</label>
              <div className="relative">
                <FileText className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
                <textarea 
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Happy Married Life..."
                  rows={2}
                  className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/50"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button 
                type="submit"
                className="bg-gold-gradient text-purple-950 font-bold px-8 py-2.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer border-0"
              >
                <Plus className="h-4 w-4" />
                <span>Save Entry</span>
              </button>
            </div>
          </form>
        </div>

        {/* AI Voice Phrase Simulation Panel */}
        <div className="space-y-6">
          <div className="glass-card p-6 border-white/5">
            <h3 className="font-semibold text-white mb-2 flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-[#d4af37]" />
              <span>Simulate Voice Phrases</span>
            </h3>
            <p className="text-[10px] text-purple-200/50 mb-6 leading-relaxed font-sans">
              Click any simulated voice entry phrase below. The platform AI will translate the language and auto-fill the forms instantly.
            </p>

            <div className="space-y-4">
              {SIMULATED_SPEECH.map((item, index) => (
                <button
                  key={index}
                  onClick={() => handleSpeechSimulation(item)}
                  disabled={isRecording}
                  className="w-full text-left p-3.5 rounded-xl bg-purple-950/40 hover:bg-purple-950/80 border border-white/5 hover:border-purple-500/30 transition-all cursor-pointer flex flex-col space-y-1.5"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] uppercase font-bold text-[#d4af37]">{item.lang} Input</span>
                    <Volume2 className="h-3 w-3 text-purple-300/40" />
                  </div>
                  <p className="text-xs text-white italic">"{item.text}"</p>
                  <div className="flex items-center justify-between text-[9px] text-purple-300/50 pt-1.5 border-t border-white/5">
                    <span>Parsed Guest: {item.parsed.name}</span>
                    <span>₹{item.parsed.amount}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* SUCCESS & RECEIPT MODAL */}
      {isSuccessModalOpen && savedContribution && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-center items-center p-4">
          <div className="glass-card border-[#d4af37]/40 w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="text-center mb-6">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 mx-auto mb-3">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-white font-serif-lux">Moyi Contribution Saved</h3>
                <p className="text-xs text-purple-300/40 mt-1">Receipt reference: {savedContribution.receiptNumber}</p>
              </div>

              {/* Receipt View Toggles */}
              <div className="flex justify-center border-b border-white/5 mb-6 text-xs font-semibold">
                <button 
                  onClick={() => setReceiptType("digital")}
                  className={`pb-3 px-4 cursor-pointer border-0 bg-transparent ${receiptType === "digital" ? "text-[#d4af37] border-b-2 border-[#d4af37]" : "text-purple-300/40"}`}
                >
                  WhatsApp Text
                </button>
                <button 
                  onClick={() => setReceiptType("pdf")}
                  className={`pb-3 px-4 cursor-pointer border-0 bg-transparent ${receiptType === "pdf" ? "text-[#d4af37] border-b-2 border-[#d4af37]" : "text-purple-300/40"}`}
                >
                  PDF Receipt
                </button>
              </div>

              {/* Digital WhatsApp Preview */}
              {receiptType === "digital" && (
                <div className="bg-[#0b141a] text-purple-200 p-6 rounded-2xl border border-emerald-950 font-mono text-xs max-w-sm mx-auto shadow-inner leading-relaxed">
                  <p className="text-emerald-400 font-bold mb-3 flex items-center gap-1.5">
                    <span>💜 SMART MOYI</span>
                  </p>
                  <p className="font-bold">New Wedding Contribution Received</p>
                  <br />
                  <p><span className="text-purple-300/50">Guest:</span> {savedContribution.guestName}</p>
                  <p><span className="text-purple-300/50">Village:</span> {savedContribution.village}</p>
                  <p><span className="text-purple-300/50">Amount:</span> ₹{savedContribution.amount}</p>
                  <p><span className="text-purple-300/50">Receipt ID:</span> {savedContribution.receiptNumber}</p>
                  <br />
                  <p className="text-emerald-400">Thank you.</p>
                </div>
              )}

              {/* PDF Preview */}
              {receiptType === "pdf" && (
                <div className="bg-white text-purple-950 p-6 rounded-xl border border-white max-w-md mx-auto flex flex-col space-y-4">
                  <div className="text-center border-b border-purple-950/10 pb-4">
                    <p className="font-serif-lux font-bold text-lg text-purple-900 tracking-wider">SMART MOYI</p>
                    <p className="text-[10px] text-purple-950/50">Priya &amp; Chandru's Wedding Campaign</p>
                  </div>
                  
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <p className="text-purple-950/60 font-semibold">Receipt To:</p>
                      <p className="font-bold text-sm text-purple-900">{savedContribution.guestName}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-purple-950/60">Receipt No:</p>
                      <p className="font-mono font-bold text-purple-900">{savedContribution.receiptNumber}</p>
                    </div>
                  </div>

                  <hr className="border-purple-950/10" />

                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-xl">
                    <span className="text-xs text-purple-900/60 font-semibold">Total Amount Contributed:</span>
                    <span className="text-xl font-bold text-purple-900">₹{savedContribution.amount}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 justify-end border-t border-white/5 pt-6 mt-8">
              <button 
                onClick={() => setIsSuccessModalOpen(false)}
                className="px-4 py-2 border border-white/5 rounded-xl hover:bg-white/5 text-xs font-semibold text-purple-200 cursor-pointer"
              >
                Close
              </button>
              <button 
                onClick={() => window.print()}
                className="bg-gold-gradient text-purple-950 font-bold px-6 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer border-0"
              >
                <Printer className="h-4 w-4" />
                <span>Print Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
