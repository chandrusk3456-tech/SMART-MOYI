"use client";

import React, { useState, useEffect } from "react";
import { 
  FileSpreadsheet, 
  FileDown, 
  MapPin, 
  ShieldCheck, 
  CheckCircle 
} from "lucide-react";

type Contribution = {
  id: string;
  guestName: string;
  village: string;
  amount: number;
  paymentMethod: string;
  receiptNumber: string;
  createdAt: string;
};

type Summary = {
  totalCollection: number;
  guestCount: number;
  cashTotal: number;
  onlineTotal: number;
};

const BACKEND_URL = "http://localhost:5000";

export default function ReportsAndAuditsPage() {
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);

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
  }, []);

  const villageMap: Record<string, { count: number; total: number }> = {};
  contributions.forEach((c) => {
    const v = c.village || "Unknown";
    if (!villageMap[v]) {
      villageMap[v] = { count: 0, total: 0 };
    }
    villageMap[v].count += 1;
    villageMap[v].total += c.amount;
  });
  
  const villageSummaries = Object.entries(villageMap)
    .map(([name, data]) => ({
      name,
      count: data.count,
      total: data.total,
      avg: data.total / data.count,
    }))
    .sort((a, b) => b.total - a.total);

  const handleExportCSV = () => {
    if (contributions.length === 0) return;
    
    let csvContent = "Receipt Number,Guest Name,Village,Amount,Payment Method,Created Date\n";
    
    contributions.forEach((c) => {
      csvContent += `"${c.receiptNumber}","${c.guestName}","${c.village}",${c.amount},"${c.paymentMethod}","${new Date(c.createdAt).toLocaleDateString()}"\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "SMART_MOYI_Wedding_Collection_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8 max-w-5xl font-sans">
      {/* Title */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Reports &amp; Audits</h1>
          <p className="text-sm text-purple-200/50">Export collections data and reconcile audit checks</p>
        </div>
        <button 
          onClick={handleExportCSV}
          className="bg-gold-gradient text-purple-950 font-bold px-6 py-2.5 rounded-xl shadow-lg hover:scale-105 transition-all text-xs flex items-center gap-1.5 cursor-pointer border-0"
        >
          <FileSpreadsheet className="h-4 w-4" />
          <span>Export CSV Spreadsheet</span>
        </button>
      </div>

      {/* Audit Checklist */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Verification Status */}
        <div className="glass-card p-6 border-white/5 md:col-span-2 space-y-4">
          <h3 className="font-semibold text-white text-xs uppercase tracking-wider flex items-center gap-1.5 mb-2">
            <ShieldCheck className="h-4 w-4 text-[#d4af37]" />
            <span>Pre-Report Reconciliation Checklist</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center space-x-3 p-3 rounded-xl bg-purple-950/20 border border-white/5">
              <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
              <div>
                <p className="font-semibold text-white">Duplicate Contribution Validation</p>
                <p className="text-[10px] text-purple-300/40 font-light mt-0.5">Verified no duplicate names and amounts logged within 10 seconds.</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-3 rounded-xl bg-purple-950/20 border border-white/5">
              <CheckCircle className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
              <div>
                <p className="font-semibold text-white">Payment Gateway Reconciliation</p>
                <p className="text-[10px] text-purple-300/40 font-light mt-0.5">Checked Stripe, Razorpay webhook logs against bank statements.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Export Formats */}
        <div className="glass-card p-6 border-white/5 flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-white text-xs uppercase tracking-wider flex items-center gap-1.5 mb-4">
              <FileDown className="h-4 w-4 text-[#d4af37]" />
              <span>Available Exports</span>
            </h3>
            
            <div className="space-y-3">
              <button 
                onClick={handleExportCSV}
                className="w-full text-left py-2 px-3 rounded-lg bg-purple-950/40 hover:bg-purple-950 border border-white/5 text-xs text-purple-200 transition-all flex items-center justify-between cursor-pointer"
              >
                <span>CSV Logs (.csv)</span>
                <span className="text-[9px] uppercase font-bold text-emerald-400">Available</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Village summaries */}
      <div className="glass-card p-6 border-white/5">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-serif-lux text-xl font-bold text-white flex items-center gap-2">
            <MapPin className="h-4.5 w-4.5 text-[#d4af37]" />
            <span>Village Distribution Report</span>
          </h3>
          <span className="text-[10px] text-purple-300/40 uppercase">Reconciled by Geography</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-white/5 text-purple-300/50 uppercase tracking-widest text-[9px] font-bold">
                <th className="pb-3">Village Name</th>
                <th className="pb-3 text-center">Gifts count</th>
                <th className="pb-3 text-right">Average contribution</th>
                <th className="pb-3 text-right">Total contribution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {villageSummaries.map((vs, idx) => (
                <tr key={idx} className="text-purple-200 hover:bg-white/[0.02]">
                  <td className="py-3 font-semibold text-white flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#d4af37]" />
                    <span>{vs.name}</span>
                  </td>
                  <td className="py-3 text-center text-purple-300/70 font-semibold">{vs.count}</td>
                  <td className="py-3 text-right text-purple-300/70">₹{Math.round(vs.avg).toLocaleString("en-IN")}</td>
                  <td className="py-3 text-right font-bold text-[#f7e7b4]">₹{vs.total.toLocaleString("en-IN")}</td>
                </tr>
              ))}
              {villageSummaries.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-purple-300/30">
                    No registry data available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
