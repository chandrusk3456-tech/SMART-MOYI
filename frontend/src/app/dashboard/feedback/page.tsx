"use client";

import React, { useState, useEffect } from "react";
import { Star, MessageSquare, Plus, Check } from "lucide-react";

type Feedback = {
  id: string;
  guestName: string;
  rating: number;
  comments: string;
  createdAt: string;
};

const BACKEND_URL = "http://localhost:5000";

export default function GuestFeedbackPage() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [avgRating, setAvgRating] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const [guestName, setGuestName] = useState("");
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchFeedback = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/feedback`);
      const data = await res.json();
      setFeedbacks(data.feedbacks || []);
      setAvgRating(data.stats?.avg || 0);
      setTotalCount(data.stats?.count || 0);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchFeedback();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guestName, rating, comments }),
      });
      const data = await res.json();
      if (data.success) {
        setGuestName("");
        setComments("");
        setRating(5);
        fetchFeedback();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Guest Reviews &amp; Feedback</h1>
        <p className="text-sm text-purple-200/50">Capture ratings, congratulations, and platform experience feedback logs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {/* Rating KPI summary */}
        <div className="glass-card p-6 border-white/5 space-y-4">
          <h3 className="font-semibold text-white text-xs uppercase tracking-wider">Overall Rating Stats</h3>
          
          <div className="text-center py-6 bg-purple-950/20 rounded-2xl border border-white/5">
            <h2 className="text-5xl font-extrabold text-[#d4af37] font-serif-lux">
              {Number(avgRating).toFixed(1)}
            </h2>
            <div className="flex justify-center space-x-1 mt-2 text-[#d4af37]">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  className={`h-4.5 w-4.5 ${s <= Math.round(avgRating) ? "fill-[#d4af37]" : "opacity-30"}`} 
                />
              ))}
            </div>
            <p className="text-[10px] text-purple-300/40 uppercase mt-4 font-semibold">Based on {totalCount} reviews</p>
          </div>

          {/* Review Logging Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-4 border-t border-white/5">
            <h4 className="font-semibold text-xs text-white uppercase tracking-wider">Leave a Review</h4>
            
            <div>
              <label className="block text-[9px] uppercase font-bold text-purple-300/60 mb-1">Your Name *</label>
              <input 
                type="text" 
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="E.g., Anand S"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4af37]/50"
              />
            </div>

            <div>
              <label className="block text-[9px] uppercase font-bold text-purple-300/60 mb-1">Rating</label>
              <div className="flex space-x-2 text-[#d4af37]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setRating(s)}
                    className="p-1 cursor-pointer border-0 bg-transparent text-[#d4af37]"
                  >
                    <Star className={`h-6 w-6 ${s <= rating ? "fill-[#d4af37]" : "opacity-25"}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[9px] uppercase font-bold text-purple-300/60 mb-1">Comments</label>
              <textarea 
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Wonderful platform experience!"
                rows={2}
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4af37]/50"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gold-gradient text-purple-950 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer border-0"
            >
              <Plus className="h-4 w-4" />
              <span>{isSubmitting ? "Saving..." : "Submit Review"}</span>
            </button>
          </form>
        </div>

        {/* Feedback log feeds */}
        <div className="glass-card p-6 border-white/5 md:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-serif-lux text-xl font-bold text-white flex items-center gap-2">
              <MessageSquare className="h-4.5 w-4.5 text-[#d4af37]" />
              <span>Guest Review Ledger</span>
            </h3>
            <span className="text-[9px] text-purple-300/40 uppercase">Reconciled reviews</span>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {feedbacks.map((f) => (
              <div key={f.id} className="p-4 rounded-2xl bg-purple-950/20 border border-white/5 text-xs space-y-2">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-white">{f.guestName}</h4>
                    <span className="text-[9px] text-purple-300/40">{new Date(f.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex space-x-0.5 text-[#d4af37]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star 
                        key={s} 
                        className={`h-3 w-3 ${s <= f.rating ? "fill-[#d4af37]" : "opacity-25"}`} 
                      />
                    ))}
                  </div>
                </div>
                {f.comments && (
                  <p className="text-purple-200/70 font-light italic leading-relaxed">
                    "{f.comments}"
                  </p>
                )}
              </div>
            ))}
            {feedbacks.length === 0 && (
              <p className="text-center py-20 text-purple-300/30 text-xs">No reviews submitted yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
