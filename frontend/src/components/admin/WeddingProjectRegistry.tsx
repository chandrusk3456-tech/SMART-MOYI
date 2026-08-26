"use client";

import React, { useState, useMemo, useRef } from "react";
import { useAdminState, WeddingProject } from "./AdminStateContext";
import { COVER_THEMES, ALBUM_THEMES, LAST_PAGE_THEMES } from "./album-themes-data";
import { exportGuestEntriesToExcel, exportGuestEntriesToCsv } from "./excel-export-utility";
import { 
  FolderPlus, 
  Plus, 
  Search, 
  Filter, 
  SlidersHorizontal, 
  BookOpen, 
  Edit3, 
  Printer, 
  Download, 
  FileSpreadsheet, 
  Copy, 
  Trash2, 
  Calendar, 
  MapPin, 
  Users, 
  Coins, 
  Sparkles, 
  CheckCircle2, 
  X, 
  Camera, 
  Palette, 
  FileText, 
  Clock, 
  ExternalLink,
  ShieldAlert,
  ArrowRight
} from "lucide-react";

type RegistryProps = {
  onOpenMemoryBook: (projectId: string) => void;
};

export default function WeddingProjectRegistry({ onOpenMemoryBook }: RegistryProps) {
  const { 
    projects, 
    activeProjectId, 
    setActiveProjectId, 
    createProject, 
    updateProject, 
    duplicateProject, 
    deleteProject 
  } = useAdminState();

  // Search, Filter & Sort State (FEATURE 10)
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Upcoming" | "Completed" | "Archived">("All");
  const [sortBy, setSortBy] = useState<"Newest" | "Oldest" | "Date" | "LastUpdated" | "GuestCount">("Newest");

  // Add / Edit Modal State (FEATURE 3 & 5)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<WeddingProject | null>(null);

  // Form Fields
  const [weddingName, setWeddingName] = useState("");
  const [brideName, setBrideName] = useState("");
  const [groomName, setGroomName] = useState("");
  const [weddingDate, setWeddingDate] = useState("25 August 2026");
  const [weddingTime, setWeddingTime] = useState("9:30 AM");
  const [venue, setVenue] = useState("");
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState<"Upcoming" | "Completed" | "Archived">("Upcoming");
  const [couplePhoto, setCouplePhoto] = useState<string>("https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80");
  const [coverThemeId, setCoverThemeId] = useState("cover-1");
  const [albumThemeId, setAlbumThemeId] = useState("south-1");
  const [lastPageThemeId, setLastPageThemeId] = useState("last-1");
  const [thankYouMessage, setThankYouMessage] = useState("Thank you for being a cherished part of our wedding journey. Your blessings and love make our celebration eternal.");

  // Confirmation Modals State
  const [deleteConfirmProject, setDeleteConfirmProject] = useState<WeddingProject | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const triggerToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  // Open modal for new project (FEATURE 2)
  const handleOpenAddModal = () => {
    setEditingProject(null);
    setWeddingName("");
    setBrideName("");
    setGroomName("");
    setWeddingDate("25 August 2026");
    setWeddingTime("9:30 AM");
    setVenue("Royal Mahal, Bypass Road");
    setAddress("Madurai, Tamil Nadu");
    setStatus("Upcoming");
    setCouplePhoto("https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80");
    setCoverThemeId("cover-1");
    setAlbumThemeId("south-1");
    setLastPageThemeId("last-1");
    setThankYouMessage("Thank you for being a cherished part of our wedding journey. Your blessings and love make our celebration eternal.");
    setIsModalOpen(true);
  };

  // Open modal for editing project (FEATURE 5)
  const handleOpenEditModal = (proj: WeddingProject) => {
    setEditingProject(proj);
    setWeddingName(proj.weddingName);
    setBrideName(proj.brideName);
    setGroomName(proj.groomName);
    setWeddingDate(proj.weddingDate);
    setWeddingTime(proj.weddingTime || "9:30 AM");
    setVenue(proj.venue);
    setAddress(proj.address || "");
    setStatus(proj.status);
    setCouplePhoto(proj.couplePhoto || "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80");
    setCoverThemeId(proj.coverThemeId || "cover-1");
    setAlbumThemeId(proj.albumThemeId || "south-1");
    setLastPageThemeId(proj.lastPageThemeId || "last-1");
    setThankYouMessage(proj.thankYouMessage || "Thank you for being a cherished part of our wedding journey.");
    setIsModalOpen(true);
  };

  // Photo Upload Handler
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setCouplePhoto(ev.target.result as string);
          triggerToast("📷 Photo uploaded successfully");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Save Modal Handler (FEATURE 3, 5, 11)
  const handleSaveModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!weddingName || !brideName || !groomName) return;

    if (editingProject) {
      updateProject(editingProject.id, {
        weddingName,
        brideName,
        groomName,
        weddingDate,
        weddingTime,
        venue,
        address,
        status,
        couplePhoto,
        coverThemeId,
        albumThemeId,
        lastPageThemeId,
        thankYouMessage
      });
      triggerToast(`✅ Wedding project updated: "${weddingName}"`);
    } else {
      const created = createProject({
        weddingName,
        brideName,
        groomName,
        weddingDate,
        weddingTime,
        venue,
        address,
        status,
        couplePhoto,
        coverThemeId,
        albumThemeId,
        lastPageThemeId,
        thankYouMessage
      });
      triggerToast(`🎉 New wedding project created: "${created.weddingName}"`);
    }

    setIsModalOpen(false);
  };

  // Action Handlers
  const handleDuplicate = (proj: WeddingProject) => {
    const dup = duplicateProject(proj.id);
    triggerToast(`📋 Duplicated template: "${dup.weddingName}"`);
  };

  const handleDeleteConfirm = () => {
    if (deleteConfirmProject) {
      deleteProject(deleteConfirmProject.id);
      triggerToast(`🗑 Wedding project deleted permanently.`);
      setDeleteConfirmProject(null);
    }
  };

  const handleOpenMemoryBookClick = (proj: WeddingProject) => {
    setActiveProjectId(proj.id);
    onOpenMemoryBook(proj.id);
    triggerToast(`📖 Opened Memory Book for "${proj.weddingName}"`);
  };

  // Filtered & Sorted Projects (FEATURE 10)
  const filteredProjects = useMemo(() => {
    let list = projects.filter(p => {
      const matchesSearch = 
        p.weddingName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brideName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.groomName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.venue.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.weddingDate.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === "All" || p.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    return list.sort((a, b) => {
      if (sortBy === "Newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortBy === "Oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortBy === "GuestCount") return b.guests.length - a.guests.length;
      if (sortBy === "LastUpdated") return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      return new Date(b.weddingDate).getTime() - new Date(a.weddingDate).getTime();
    });
  }, [projects, searchQuery, statusFilter, sortBy]);

  return (
    <div className="space-y-8 max-w-6xl relative font-sans">
      {/* Toast Notification */}
      {toastText && (
        <div className="fixed top-6 right-6 z-[10000] bg-[#140f23] border border-[#d4af37] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold animate-fade-in no-print">
          <Sparkles className="h-4 w-4 text-[#d4af37]" />
          <span>{toastText}</span>
        </div>
      )}

      {/* Hidden File Input for Couple Photo */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handlePhotoUpload}
        accept="image/png, image/jpeg, image/jpg, image/webp"
        className="hidden"
      />

      {/* Header & Add New Wedding Button (FEATURE 2) */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 no-print">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[9px] uppercase font-bold text-[#f7e7b4] bg-[#d4af37]/10 px-2 py-0.5 rounded-full border border-[#d4af37]/20">
              Admin Exclusive Registry
            </span>
            <span className="text-[9px] uppercase font-bold text-purple-300 bg-purple-950 px-2 py-0.5 rounded-full border border-purple-500/20">
              {projects.length} Total Projects
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Wedding Project Registry</h1>
          <p className="text-sm text-purple-200/50">
            Master repository for creating, editing, duplicating, and managing all wedding projects
          </p>
        </div>

        {/* FEATURE 2: ADD NEW WEDDING BUTTON */}
        <button
          onClick={handleOpenAddModal}
          className="bg-gold-gradient text-purple-950 font-extrabold px-6 py-3.5 rounded-2xl text-xs flex items-center gap-2 shadow-xl hover:scale-105 transition-all border-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>➕ Add New Wedding</span>
        </button>
      </div>

      {/* Search, Filter & Sort Toolbar (FEATURE 10) */}
      <div className="glass-card p-4 md:p-5 border-white/10 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 no-print">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects by wedding name, bride, groom, venue, or date..."
            className="w-full bg-purple-950/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex items-center space-x-1.5 bg-purple-950/80 p-1 rounded-xl border border-white/10 text-xs overflow-x-auto">
          {(["All", "Upcoming", "Completed", "Archived"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all border-0 cursor-pointer whitespace-nowrap ${
                statusFilter === st
                  ? "bg-gold-gradient text-purple-950 shadow-md"
                  : "text-purple-300/40 hover:text-white bg-transparent"
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center space-x-2 text-xs">
          <SlidersHorizontal className="h-4 w-4 text-purple-300/60 shrink-0" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="bg-[#170e30] border border-white/10 rounded-xl px-3 py-2 text-xs text-purple-200 focus:outline-none font-semibold cursor-pointer"
          >
            <option value="Newest">Newest First</option>
            <option value="Oldest">Oldest First</option>
            <option value="Date">Wedding Date</option>
            <option value="LastUpdated">Last Updated</option>
            <option value="GuestCount">Most Guests</option>
          </select>
        </div>
      </div>

      {/* ======================================================
          PROJECTS LIST CARDS GRID (FEATURE 4 & 6)
          ====================================================== */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((proj) => {
          const isActive = proj.id === activeProjectId;
          const totalContr = proj.guests.reduce((sum, g) => sum + g.amount, 0);
          const cashContr = proj.guests.filter(g => g.paymentMethod === "Cash").reduce((sum, g) => sum + g.amount, 0);
          const qrContr = proj.guests.filter(g => g.paymentMethod === "QR Payment").reduce((sum, g) => sum + g.amount, 0);
          const upiContr = proj.guests.filter(g => g.paymentMethod === "UPI Transfer").reduce((sum, g) => sum + g.amount, 0);

          return (
            <div
              key={proj.id}
              className={`glass-card p-6 md:p-7 rounded-3xl border transition-all duration-300 flex flex-col justify-between space-y-5 relative overflow-hidden group ${
                isActive
                  ? "bg-purple-950/80 border-2 border-[#d4af37] shadow-2xl shadow-[#d4af37]/15"
                  : "bg-purple-950/40 border-white/10 hover:border-[#d4af37]/50 hover:scale-[1.01]"
              }`}
            >
              {/* Top Banner & Status Badge */}
              <div className="space-y-4">
                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                  <img
                    src={proj.couplePhoto || "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80"}
                    alt={proj.weddingName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                  {/* Status Badge */}
                  <span className={`absolute top-3 left-3 text-[9px] uppercase font-extrabold px-3 py-1 rounded-full border shadow-md ${
                    proj.status === "Completed"
                      ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                      : proj.status === "Upcoming"
                      ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                      : "bg-purple-500/20 text-purple-300 border-purple-500/40"
                  }`}>
                    {proj.status}
                  </span>

                  {/* Active Indicator Badge */}
                  {isActive && (
                    <span className="absolute top-3 right-3 text-[9px] uppercase font-bold text-purple-950 bg-gold-gradient px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3 fill-purple-950" />
                      Active Project
                    </span>
                  )}

                  {/* Bottom Image Overlay Title */}
                  <div className="absolute bottom-3 left-4 right-4 space-y-0.5">
                    <span className="text-[9px] uppercase tracking-widest text-[#f7e7b4] font-bold block">
                      {proj.brideName} &amp; {proj.groomName}
                    </span>
                    <h3 className="text-lg font-bold text-white font-serif-lux truncate">{proj.weddingName}</h3>
                  </div>
                </div>

                {/* Wedding Meta Details */}
                <div className="space-y-2 text-xs text-purple-200/80">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-purple-300/50 flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#d4af37]" />
                      Date:
                    </span>
                    <strong className="text-white">{proj.weddingDate} ({proj.weddingTime})</strong>
                  </div>

                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-purple-300/50 flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#d4af37]" />
                      Venue:
                    </span>
                    <strong className="text-white truncate max-w-[180px]">{proj.venue}</strong>
                  </div>
                </div>

                {/* FEATURE 6: PROJECT DASHBOARD METRICS */}
                <div className="grid grid-cols-2 gap-2 bg-black/60 p-3 rounded-2xl border border-white/10 text-xs font-sans">
                  <div>
                    <span className="text-[8px] uppercase font-bold text-purple-300/50 block">Guests Registered</span>
                    <span className="text-base font-extrabold text-white">{proj.guests.length} Guests</span>
                  </div>

                  <div className="text-right">
                    <span className="text-[8px] uppercase font-bold text-purple-300/50 block">Total Moi Collection</span>
                    <span className="text-base font-extrabold text-[#f7e7b4]">₹{totalContr.toLocaleString("en-IN")}</span>
                  </div>

                  <div className="col-span-2 border-t border-white/5 pt-2 flex justify-between items-center text-[9px] text-purple-300/50">
                    <span>Cash: ₹{cashContr.toLocaleString("en-IN")}</span>
                    <span>QR/UPI: ₹{(qrContr + upiContr).toLocaleString("en-IN")}</span>
                  </div>
                </div>
              </div>

              {/* FEATURE 4 & 7: ACTION BUTTONS TOOLBAR */}
              <div className="space-y-2.5 pt-1 border-t border-white/10">
                {/* Main CTA: Open Memory Book */}
                <button
                  onClick={() => handleOpenMemoryBookClick(proj)}
                  className="w-full py-3 rounded-xl bg-gold-gradient text-purple-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] transition-all border-0 cursor-pointer"
                >
                  <BookOpen className="h-4 w-4 fill-purple-950" />
                  <span>📖 Open Memory Book</span>
                </button>

                {/* Second Row: Edit & Duplicate */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <button
                    onClick={() => handleOpenEditModal(proj)}
                    className="py-2.5 rounded-xl bg-purple-900/60 hover:bg-purple-900 border border-white/10 text-purple-200 font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 className="h-3.5 w-3.5 text-[#d4af37]" />
                    <span>Edit</span>
                  </button>

                  <button
                    onClick={() => handleDuplicate(proj)}
                    className="py-2.5 rounded-xl bg-purple-900/60 hover:bg-purple-900 border border-white/10 text-purple-200 font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5 text-purple-300" />
                    <span>Duplicate</span>
                  </button>
                </div>

                {/* Third Row: Print, PDF, Reports & Delete */}
                <div className="flex justify-between items-center pt-1 text-xs">
                  <div className="flex space-x-1.5">
                    <button
                      onClick={() => {
                        setActiveProjectId(proj.id);
                        setTimeout(() => window.print(), 300);
                      }}
                      title="Print Album"
                      className="p-2 rounded-lg bg-purple-950/80 hover:bg-purple-900 text-purple-200 border border-white/10 cursor-pointer"
                    >
                      <Printer className="h-3.5 w-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        setActiveProjectId(proj.id);
                        exportGuestEntriesToExcel(proj.guests);
                      }}
                      title="Export Excel"
                      className="p-2 rounded-lg bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 border border-emerald-500/30 cursor-pointer"
                    >
                      <FileSpreadsheet className="h-3.5 w-3.5" />
                    </button>

                    <button
                      onClick={() => {
                        setActiveProjectId(proj.id);
                        exportGuestEntriesToCsv(proj.guests);
                      }}
                      title="Export CSV"
                      className="p-2 rounded-lg bg-blue-950/60 hover:bg-blue-900 text-blue-300 border border-blue-500/30 cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => setDeleteConfirmProject(proj)}
                    title="Delete Project"
                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =================================================================
          FEATURE 3 & 5: ADD / EDIT WEDDING SETUP FORM MODAL
          ================================================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-md flex justify-center items-center p-4 no-print">
          <form 
            onSubmit={handleSaveModal}
            className="glass-card border-[#d4af37]/40 w-full max-w-2xl max-h-[90vh] p-6 md:p-8 space-y-6 flex flex-col animate-fade-in relative font-sans overflow-y-auto"
          >
            <div className="flex justify-between items-center border-b border-white/10 pb-4 shrink-0">
              <div>
                <h3 className="text-xl font-bold text-white font-serif-lux flex items-center gap-2">
                  <FolderPlus className="h-5 w-5 text-[#d4af37]" />
                  <span>{editingProject ? "Edit Wedding Project" : "Add New Wedding Project"}</span>
                </h3>
                <p className="text-xs text-purple-200/50">Setup wedding registry details, couple photo, venue &amp; theme configuration</p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="text-purple-300/40 hover:text-white bg-transparent border-0 cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Couple Photo Upload Bar */}
              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-bold text-purple-300/60">Couple / Cover Photo</label>
                <div className="flex items-center space-x-4 bg-purple-950/60 p-3 rounded-2xl border border-white/10">
                  <img
                    src={couplePhoto}
                    alt="Couple Preview"
                    className="w-16 h-16 rounded-xl object-cover border-2 border-[#d4af37] shrink-0"
                  />
                  <div className="flex-1 space-y-1">
                    <p className="text-xs font-bold text-white">Upload High-Res Cover Photo</p>
                    <p className="text-[10px] text-purple-300/50">Supported: JPG, PNG, WEBP &lt; 10MB</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2.5 rounded-xl bg-gold-gradient text-purple-950 font-bold text-xs cursor-pointer border-0 shadow"
                  >
                    📷 Upload Photo
                  </button>
                </div>
              </div>

              {/* Form Input Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Wedding Name *</label>
                  <input
                    type="text"
                    required
                    value={weddingName}
                    onChange={(e) => setWeddingName(e.target.value)}
                    placeholder="E.g., Priya &amp; Chandru's Wedding"
                    className="w-full bg-purple-950/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Status *</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="w-full bg-[#170e30] border border-white/10 rounded-xl px-4 py-3 text-xs text-purple-200 focus:outline-none font-semibold"
                  >
                    <option value="Upcoming">Upcoming</option>
                    <option value="Completed">Completed</option>
                    <option value="Archived">Archived</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Bride Name *</label>
                  <input
                    type="text"
                    required
                    value={brideName}
                    onChange={(e) => setBrideName(e.target.value)}
                    placeholder="E.g., Priya Ramanathan"
                    className="w-full bg-purple-950/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Groom Name *</label>
                  <input
                    type="text"
                    required
                    value={groomName}
                    onChange={(e) => setGroomName(e.target.value)}
                    placeholder="E.g., Chandru Sundaram"
                    className="w-full bg-purple-950/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Wedding Date *</label>
                  <input
                    type="text"
                    required
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    placeholder="E.g., 25 August 2026"
                    className="w-full bg-purple-950/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Wedding Time</label>
                  <input
                    type="text"
                    value={weddingTime}
                    onChange={(e) => setWeddingTime(e.target.value)}
                    placeholder="E.g., 9:30 AM"
                    className="w-full bg-purple-950/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Venue &amp; Address *</label>
                  <input
                    type="text"
                    required
                    value={venue}
                    onChange={(e) => setVenue(e.target.value)}
                    placeholder="E.g., Royal Mahal, Bypass Road, Madurai"
                    className="w-full bg-purple-950/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
                  />
                </div>
              </div>

              {/* Theme Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Cover Theme</label>
                  <select
                    value={coverThemeId}
                    onChange={(e) => setCoverThemeId(e.target.value)}
                    className="w-full bg-[#170e30] border border-white/10 rounded-xl p-2.5 text-xs text-purple-200 focus:outline-none"
                  >
                    {COVER_THEMES.slice(0, 15).map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Album Theme</label>
                  <select
                    value={albumThemeId}
                    onChange={(e) => setAlbumThemeId(e.target.value)}
                    className="w-full bg-[#170e30] border border-white/10 rounded-xl p-2.5 text-xs text-purple-200 focus:outline-none"
                  >
                    {ALBUM_THEMES.slice(0, 15).map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Last Page Theme</label>
                  <select
                    value={lastPageThemeId}
                    onChange={(e) => setLastPageThemeId(e.target.value)}
                    className="w-full bg-[#170e30] border border-white/10 rounded-xl p-2.5 text-xs text-purple-200 focus:outline-none"
                  >
                    {LAST_PAGE_THEMES.slice(0, 15).map(t => (
                      <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1">Default Thank You Message</label>
                <textarea
                  rows={2}
                  value={thankYouMessage}
                  onChange={(e) => setThankYouMessage(e.target.value)}
                  className="w-full bg-purple-950/60 border border-white/10 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
                />
              </div>
            </div>

            {/* Modal Controls */}
            <div className="flex gap-3 justify-end pt-4 border-t border-white/10 shrink-0">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-5 py-3 rounded-xl bg-purple-950/60 hover:bg-purple-900 border border-white/10 text-xs font-semibold text-purple-200 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="bg-gold-gradient text-purple-950 font-bold px-8 py-3 rounded-xl text-xs cursor-pointer border-0 shadow-lg"
              >
                {editingProject ? "Save Changes" : "Save & Create Wedding"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =================================================================
          FEATURE 9: DELETE CONFIRMATION MODAL
          ================================================================= */}
      {deleteConfirmProject && (
        <div className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-md flex justify-center items-center p-4 no-print">
          <div className="glass-card border-rose-500/40 w-full max-w-md p-6 space-y-5 text-center animate-fade-in font-sans">
            <div className="w-14 h-14 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center text-rose-400 mx-auto">
              <ShieldAlert className="h-7 w-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white font-serif-lux">Delete Wedding Project?</h3>
              <p className="text-xs text-purple-200/70">
                Are you sure you want to permanently delete <strong className="text-white">"{deleteConfirmProject.weddingName}"</strong>?
              </p>
              <p className="text-[10px] text-rose-400 font-semibold">
                This will delete all guest entries, memory book records, QR codes, and export files.
              </p>
            </div>

            <div className="flex gap-3 justify-center pt-2">
              <button
                onClick={() => setDeleteConfirmProject(null)}
                className="px-5 py-2.5 rounded-xl bg-purple-950/60 hover:bg-purple-900 border border-white/10 text-xs font-semibold text-purple-200 cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={handleDeleteConfirm}
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs cursor-pointer border-0 shadow-lg"
              >
                Delete Project
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
