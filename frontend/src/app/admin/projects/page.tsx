"use client";

import React, { useState } from "react";
import { FolderCheck, ExternalLink, ShieldAlert } from "lucide-react";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState([
    { id: "priya-chandru-2026", title: "Priya & Chandru Wedding", date: "25 July 2026", owner: "anand@example.com", status: "Active" }
  ]);

  return (
    <div className="space-y-8 max-w-5xl font-sans">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Project Registry</h1>
        <p className="text-sm text-purple-200/50">Oversee active wedding registries, campaigns configuration, and collections data</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((p) => (
          <div key={p.id} className="glass-card p-6 border-white/5 flex flex-col justify-between items-start space-y-4">
            <div className="space-y-2">
              <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                {p.status}
              </span>
              <h3 className="text-xl font-bold text-white font-serif-lux">{p.title}</h3>
              <p className="text-xs text-purple-200/60 font-light">Owner: {p.owner} &bull; Date: {p.date}</p>
            </div>

            <div className="flex gap-2">
              <button className="bg-red-950 border border-red-500/30 text-red-200 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1 cursor-pointer">
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Override Configs</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
