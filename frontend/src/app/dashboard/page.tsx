"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { 
  DollarSign, 
  Users, 
  Gift, 
  Coins, 
  Smartphone, 
  ArrowUpRight, 
  Send,
  CheckCircle,
  Clock,
  AlertTriangle,
  RotateCcw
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

type NotificationLog = {
  id: string;
  recipient: string;
  relationship: string;
  channel: string;
  status: string;
  time: string;
};

const BACKEND_URL = "http://localhost:5000";

export default function DashboardOverviewPage() {
  const router = useRouter();
  const [contributions, setContributions] = useState<Contribution[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [logs, setLogs] = useState<NotificationLog[]>([]);
  const [isSimulating, setIsSimulating] = useState<string | null>(null);
  const [sseStatus, setSseStatus] = useState<"connected" | "connecting" | "disconnected">("disconnected");

  const fetchData = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/contributions`);
      const data = await res.json();
      setContributions(data.contributions || []);
      setSummary(data.summary || null);

      const logsRes = await fetch(`${BACKEND_URL}/api/notifications/logs`);
      const logsData = await logsRes.json();
      setLogs(
        (logsData.logs || []).map((l: any) => ({
          id: l.id,
          recipient: l.recipient,
          relationship: l.relationship,
          channel: l.channel,
          status: l.status,
          time: l.time,
        }))
      );
    } catch (err) {
      console.error("Error loading dashboard data:", err);
    }
  };

  useEffect(() => {
    fetchData();

    setSseStatus("connecting");
    const sse = new EventSource(`${BACKEND_URL}/api/real-time`);

    sse.onopen = () => {
      setSseStatus("connected");
    };

    sse.onerror = () => {
      setSseStatus("disconnected");
    };

    sse.addEventListener("contribution_new", (event: MessageEvent) => {
      const data = JSON.parse(event.data);
      console.log("[SSE] Received event:", data);
      
      setContributions(prev => [data.contribution, ...prev]);
      setSummary(data.summary);
      if (data.logs && data.logs.length > 0) {
        setLogs(prev => [...data.logs, ...prev].slice(0, 30));
      }
    });

    return () => {
      sse.close();
    };
  }, []);

  const handleSimulateWebhook = async (gateway: "stripe" | "razorpay" | "phonepe") => {
    setIsSimulating(gateway);
    try {
      let payload = {};
      if (gateway === "stripe") {
        payload = {
          id: "evt_test_" + Math.random().toString(36).substring(2, 8),
          amount: Math.floor(Math.random() * 200 + 50) * 100 * 10,
          description: "Stripe Check-out Contribution",
          metadata: {
            guestName: ["Manikandan S", "Revathi Nair", "Subramanian", "Dr. Rajesh"][Math.floor(Math.random() * 4)],
            village: ["Madurai", "Coimbatore", "Trichy", "Palakkad"][Math.floor(Math.random() * 4)],
          }
        };
      } else if (gateway === "razorpay") {
        payload = {
          payload: {
            payment: {
              entity: {
                id: "pay_test_" + Math.random().toString(36).substring(2, 8),
                amount: Math.floor(Math.random() * 150 + 20) * 100 * 100,
                notes: {
                  guestName: ["Karthikeyan Pillai", "Aishwarya Roy", "Chidambaram", "Anjali Dev"][Math.floor(Math.random() * 4)],
                  village: ["Madurai", "Karaikudi", "Tanjore", "Salem"][Math.floor(Math.random() * 4)],
                },
                acquirer_data: {
                  rrn: Math.floor(Math.random() * 900000000000 + 100000000000).toString(),
                }
              }
            }
          }
        };
      } else {
        payload = {
          transactionId: "TXN_UPI_" + Math.random().toString(36).substring(2, 8).toUpperCase(),
          amount: (Math.floor(Math.random() * 50 + 10) * 100).toString(),
          guestName: ["Vigneshwaran", "Divya Bharathi", "Srinivasan Rao", "Renuka"][Math.floor(Math.random() * 4)],
          village: ["Dindigul", "Madurai", "Bangalore", "Theni"][Math.floor(Math.random() * 4)],
          referenceNo: Math.floor(Math.random() * 900000000000 + 100000000000).toString(),
        };
      }

      const res = await fetch(`${BACKEND_URL}/api/webhooks/${gateway}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      await res.json();
      fetchData();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSimulating(null);
    }
  };

  const handleRetryLog = async (logId: string) => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/notifications/logs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ logId, channel: "SMS" }),
      });
      const data = await res.json();
      if (data.success) {
        setLogs(prev => prev.map(l => l.id === logId ? { ...l, status: "Delivered" } : l));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const cashPercent = summary && summary.totalCollection > 0 
    ? Math.round((summary.cashTotal / summary.totalCollection) * 100) 
    : 0;
  const onlinePercent = 100 - cashPercent;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Dashboard Overview</h1>
          <p className="text-sm text-purple-200/50">Reconciled event collections and notification feeds</p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-purple-300/40">Real-time Stream:</span>
          <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-950/80 border border-white/5">
            <div className={`w-2 h-2 rounded-full ${
              sseStatus === "connected" ? "bg-emerald-500 animate-pulse" : 
              sseStatus === "connecting" ? "bg-amber-500 animate-pulse" : "bg-rose-500"
            }`} />
            <span className="text-[10px] uppercase font-bold tracking-wider text-purple-200">
              {sseStatus}
            </span>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Collection */}
        <div className="glass-card p-6 border-[#d4af37]/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <DollarSign className="h-24 w-24 text-white" />
          </div>
          <div className="flex justify-between items-start">
            <span className="text-xs text-purple-200/60 font-semibold uppercase tracking-wider">Total Collection</span>
            <div className="p-1.5 bg-[#d4af37]/15 rounded-lg border border-[#d4af37]/30 text-[#f7e7b4]">
              <Coins className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-3xl font-extrabold text-[#d4af37] tracking-tight">
              ₹{summary?.totalCollection.toLocaleString("en-IN") || "0"}
            </h2>
            <div className="mt-2 flex items-center space-x-2">
              <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-bold">
                +18.3%
              </span>
              <span className="text-[10px] text-purple-300/40">Since last hour</span>
            </div>
          </div>
        </div>

        {/* Guests Contributed */}
        <div className="glass-card p-6 border-white/5">
          <div className="flex justify-between items-start">
            <span className="text-xs text-purple-200/60 font-semibold uppercase tracking-wider">Total Guests</span>
            <div className="p-1.5 bg-purple-950 rounded-lg border border-white/5 text-purple-300">
              <Users className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              {summary?.guestCount || "0"}
            </h2>
            <div className="mt-2 flex items-center space-x-2">
              <span className="text-[10px] text-purple-300/40">Average:</span>
              <span className="text-xs font-semibold text-[#f7e7b4]">
                ₹{summary && summary.guestCount > 0 ? Math.round(summary.averageContr).toLocaleString("en-IN") : "0"}
              </span>
            </div>
          </div>
        </div>

        {/* Highest Contribution */}
        <div className="glass-card p-6 border-white/5">
          <div className="flex justify-between items-start">
            <span className="text-xs text-purple-200/60 font-semibold uppercase tracking-wider">Highest Contribution</span>
            <div className="p-1.5 bg-purple-950 rounded-lg border border-white/5 text-[#d4af37]">
              <Gift className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              ₹{summary?.highestContr.toLocaleString("en-IN") || "0"}
            </h2>
            <div className="mt-2 flex items-center space-x-2 text-[10px] text-purple-300/40">
              <span>Lowest:</span>
              <span className="font-semibold text-purple-200">
                ₹{summary?.lowestContr.toLocaleString("en-IN") || "0"}
              </span>
            </div>
          </div>
        </div>

        {/* Cash vs Online Split */}
        <div className="glass-card p-6 border-white/5 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center text-xs text-purple-200/60 font-semibold uppercase tracking-wider">
              <span>Collection Split</span>
              <span className="text-[#f7e7b4] text-[10px]">{cashPercent}% Cash / {onlinePercent}% Online</span>
            </div>
            <div className="mt-4 flex h-2 rounded-full overflow-hidden bg-purple-950 border border-white/5">
              <div style={{ width: `${cashPercent}%` }} className="bg-[#d4af37]" />
              <div style={{ width: `${onlinePercent}%` }} className="bg-purple-500" />
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[10px]">
            <div className="flex flex-col">
              <span className="text-purple-300/50 uppercase">Cash</span>
              <span className="font-bold text-[#f7e7b4]">₹{summary?.cashTotal.toLocaleString("en-IN") || "0"}</span>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-purple-300/50 uppercase">Online</span>
              <span className="font-bold text-purple-300">₹{summary?.onlineTotal.toLocaleString("en-IN") || "0"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts & Actions Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trend chart */}
        <div className="glass-card p-6 border-white/5 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-serif-lux text-xl font-bold text-white">Collection Statistics</h3>
              <span className="text-[10px] text-purple-300/40 uppercase">Hourly Trend (Simulated)</span>
            </div>
            
            <div className="w-full h-56 relative flex items-end">
              <svg className="w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d4af37" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="50" x2="500" y2="50" stroke="rgba(255,255,255,0.05)" strokeDasharray="5,5" />
                <line x1="0" y1="100" x2="500" y2="100" stroke="rgba(255,255,255,0.05)" strokeDasharray="5,5" />
                <line x1="0" y1="150" x2="500" y2="150" stroke="rgba(255,255,255,0.05)" strokeDasharray="5,5" />

                <path
                  d="M 0 170 Q 100 130 200 150 T 350 110 T 500 80 L 500 200 L 0 200 Z"
                  fill="url(#goldGrad)"
                />
                <path
                  d="M 0 170 Q 100 130 200 150 T 350 110 T 500 80"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="2.5"
                />

                <path
                  d="M 0 190 Q 80 160 180 110 T 300 80 T 500 40 L 500 200 L 0 200 Z"
                  fill="url(#chartGrad)"
                />
                <path
                  d="M 0 190 Q 80 160 180 110 T 300 80 T 500 40"
                  fill="none"
                  stroke="#8b5cf6"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
            
            <div className="flex justify-between items-center text-[10px] text-purple-300/40 mt-4 px-2 font-sans">
              <span>08:00 AM</span>
              <span>10:00 AM</span>
              <span>12:00 PM</span>
              <span>02:00 PM</span>
              <span>04:00 PM</span>
              <span>06:00 PM</span>
            </div>
          </div>

          <div className="flex items-center space-x-6 border-t border-white/5 pt-4 mt-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded bg-[#d4af37]" />
              <span className="text-xs text-purple-200">Cash Entries (Moi Box)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded bg-purple-500" />
              <span className="text-xs text-purple-200">Online Transactions (UPI / Gateway)</span>
            </div>
          </div>
        </div>

        {/* Quick Actions (Simulators) */}
        <div className="glass-card p-6 border-white/5 flex flex-col justify-between">
          <div>
            <h3 className="font-serif-lux text-xl font-bold text-white mb-2">Simulate Payments</h3>
            <p className="text-xs text-purple-200/50 mb-6 leading-relaxed font-sans font-light">
              Trigger instant checkout payloads via mock payment gateways. Reconciles contributions and tests notification delivery channels.
            </p>

            <div className="space-y-4">
              <button 
                onClick={() => handleSimulateWebhook("stripe")}
                disabled={isSimulating !== null}
                className="w-full flex items-center justify-between p-4 rounded-xl bg-purple-950/40 hover:bg-purple-950/80 border border-white/5 hover:border-purple-500/40 transition-all text-left text-xs font-semibold text-white cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                    <DollarSign className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold">Stripe Gateway Checkout</p>
                    <p className="text-[10px] text-purple-300/50 font-normal">Card Transaction & Reconcile</p>
                  </div>
                </div>
                {isSimulating === "stripe" ? (
                  <span className="text-[9px] uppercase tracking-wider text-amber-400 animate-pulse">Running</span>
                ) : (
                  <ArrowUpRight className="h-4 w-4 text-purple-300/50" />
                )}
              </button>

              <button 
                onClick={() => handleSimulateWebhook("razorpay")}
                disabled={isSimulating !== null}
                className="w-full flex items-center justify-between p-4 rounded-xl bg-purple-950/40 hover:bg-purple-950/80 border border-white/5 hover:border-[#d4af37]/30 transition-all text-left text-xs font-semibold text-white cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-[#d4af37]/15 text-[#f7e7b4]">
                    <Smartphone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold">Razorpay UPI / QR Scan</p>
                    <p className="text-[10px] text-purple-300/50 font-normal">Signature Verification Mock</p>
                  </div>
                </div>
                {isSimulating === "razorpay" ? (
                  <span className="text-[9px] uppercase tracking-wider text-amber-400 animate-pulse">Running</span>
                ) : (
                  <ArrowUpRight className="h-4 w-4 text-purple-300/50" />
                )}
              </button>

              <button 
                onClick={() => handleSimulateWebhook("phonepe")}
                disabled={isSimulating !== null}
                className="w-full flex items-center justify-between p-4 rounded-xl bg-purple-950/40 hover:bg-purple-950/80 border border-white/5 hover:border-purple-500/40 transition-all text-left text-xs font-semibold text-white cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 rounded-lg bg-purple-50/10 text-purple-400">
                    <Send className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold">PhonePe direct UPI payload</p>
                    <p className="text-[10px] text-purple-300/50 font-normal">Simulate QR code callback</p>
                  </div>
                </div>
                {isSimulating === "phonepe" ? (
                  <span className="text-[9px] uppercase tracking-wider text-amber-400 animate-pulse">Running</span>
                ) : (
                  <ArrowUpRight className="h-4 w-4 text-purple-300/50" />
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 text-center bg-[#d4af37]/5 border border-[#d4af37]/10 p-3 rounded-xl">
            <span className="text-[10px] text-[#f7e7b4] leading-relaxed block font-light">
              💡 Pressing any simulate button generates a mock transaction, increments dashboard metrics, and alerts target recipients in real time.
            </span>
          </div>
        </div>
      </div>

      {/* Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Contributions */}
        <div className="glass-card p-6 border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-serif-lux text-xl font-bold text-white">Recent Contributions</h3>
            <span className="text-[10px] text-purple-300/40 uppercase">Latest 5 Entries</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-white/5 text-purple-300/50 uppercase tracking-widest text-[9px] font-bold">
                  <th className="pb-3">Guest Name</th>
                  <th className="pb-3">Village</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Payment</th>
                  <th className="pb-3">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {contributions.slice(0, 5).map((c) => (
                  <tr key={c.id} className="text-purple-200 hover:bg-white/[0.02]">
                    <td className="py-3 font-semibold text-white">{c.guestName}</td>
                    <td className="py-3 text-purple-300/70">{c.village}</td>
                    <td className="py-3 font-bold text-[#f7e7b4]">₹{c.amount.toLocaleString("en-IN")}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        c.paymentMethod === "Cash" ? "bg-amber-500/10 text-amber-400" : "bg-purple-500/10 text-purple-300"
                      }`}>
                        {c.paymentMethod}
                      </span>
                    </td>
                    <td className="py-3 text-[10px] font-mono text-purple-300/40">{c.receiptNumber}</td>
                  </tr>
                ))}
                {contributions.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-purple-300/30">
                      No contributions logged yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Notification Logs */}
        <div className="glass-card p-6 border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-serif-lux text-xl font-bold text-white">Recent Payment Notifications</h3>
            <span className="text-[10px] text-purple-300/40 uppercase">Audit Trail logs</span>
          </div>
          
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
            {logs.slice(0, 5).map((log, index) => (
              <div key={log.id + index} className="flex justify-between items-center p-3 rounded-xl bg-purple-950/20 border border-white/5 text-xs">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-semibold text-white">
                      {log.channel} sent to {log.recipient}
                    </p>
                    <p className="text-[9px] text-purple-300/40 font-normal">
                      Role: {log.relationship} &bull; Time: {log.time}
                    </p>
                  </div>
                </div>
                <div>
                  <span className="text-[9px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-bold uppercase">
                    OK
                  </span>
                </div>
              </div>
            ))}
            {logs.length === 0 && (
              <p className="text-center py-8 text-purple-300/30 text-xs">
                No payment notification logs yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
