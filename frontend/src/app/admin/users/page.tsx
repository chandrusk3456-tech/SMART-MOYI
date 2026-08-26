"use client";

import React, { useState } from "react";
import { UserCheck, Trash2, Search, Plus } from "lucide-react";

export default function AdminUsersPage() {
  const [users, setUsers] = useState([
    { id: "1", name: "Anand Kumar", email: "anand@example.com", role: "Organizer", status: "Active" },
    { id: "2", name: "Principal Admin", email: "admin@clientbridge.com", role: "SuperAdmin", status: "Active" },
    { id: "3", name: "Ramanathan", email: "ramanathan@example.com", role: "Viewer", status: "Active" }
  ]);

  return (
    <div className="space-y-8 max-w-5xl font-sans">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">User Management</h1>
          <p className="text-sm text-purple-200/50">Administer registered system users, project roles, and login access states</p>
        </div>
        
        <button className="bg-red-950 border border-red-500/30 text-red-200 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer">
          <Plus className="h-4 w-4" />
          <span>Add New Account</span>
        </button>
      </div>

      <div className="glass-card p-6 border-white/5">
        <div className="flex items-center space-x-3 mb-6 bg-purple-950/20 border border-white/5 p-3 rounded-xl max-w-md">
          <Search className="h-4.5 w-4.5 text-purple-300/40" />
          <input 
            type="text" 
            placeholder="Search users email or name..."
            className="bg-transparent border-none text-xs text-white placeholder-purple-300/30 focus:outline-none w-full"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-white/5 text-purple-300/50 uppercase tracking-widest text-[9px] font-bold">
                <th className="pb-3">Name</th>
                <th className="pb-3">Email Address</th>
                <th className="pb-3">System Role</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((u) => (
                <tr key={u.id} className="text-purple-200 hover:bg-white/[0.02]">
                  <td className="py-3 font-semibold text-white flex items-center gap-2">
                    <div className="w-6 h-6 bg-purple-950 rounded-full flex items-center justify-center text-[10px] font-bold">
                      {u.name[0]}
                    </div>
                    <span>{u.name}</span>
                  </td>
                  <td className="py-3 text-purple-300/70">{u.email}</td>
                  <td className="py-3 font-medium">{u.role}</td>
                  <td className="py-3">
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2 py-0.5 rounded-full text-[9px] font-bold">
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button className="p-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/10 cursor-pointer">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
