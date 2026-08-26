"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAdminState } from "./AdminStateContext";
import { 
  QrCode, 
  Upload, 
  Trash2, 
  RefreshCw, 
  AlertCircle, 
  FileText, 
  Clock, 
  HardDrive, 
  CheckCircle2, 
  UserCheck, 
  ShieldCheck, 
  X,
  AlertTriangle
} from "lucide-react";

export default function AdminQrImageManager() {
  const { qrAsset, savePersistentQrAsset, removePersistentQrAsset } = useAdminState();

  const [isLoading, setIsLoading] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
  const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp"];

  useEffect(() => {
    // Brief skeleton simulation for loading cached asset
    const timer = setTimeout(() => setIsLoading(false), 300);
    return () => clearTimeout(timer);
  }, []);

  const processFile = (file: File) => {
    setErrorMsg(null);

    // Validate Format
    if (!ALLOWED_TYPES.includes(file.type.toLowerCase())) {
      setErrorMsg("Invalid file format. Supported formats: PNG, JPG, JPEG, WEBP.");
      return;
    }

    // Validate Size
    if (file.size > MAX_SIZE_BYTES) {
      setErrorMsg("File size exceeds maximum limit of 10 MB.");
      return;
    }

    // Read File Data URL for Permanent Storage
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        const base64Data = e.target.result as string;

        // Format file size
        const sizeFormatted = file.size > 1024 * 1024
          ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
          : `${(file.size / 1024).toFixed(1)} KB`;

        const nowStr = new Date().toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit"
        });

        // Save persistently across page navigation, browser refresh, logins
        savePersistentQrAsset({
          imageUrl: base64Data,
          fileName: file.name,
          fileSize: sizeFormatted,
          uploadedBy: "admin@smartmoyi.com",
          uploadedDate: nowStr,
          lastUpdated: nowStr
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const confirmRemoveQrImage = () => {
    removePersistentQrAsset();
    setShowDeleteConfirm(false);
    setErrorMsg(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const triggerFileSelect = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="space-y-6 max-w-4xl relative">
      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/png, image/jpeg, image/jpg, image/webp"
        className="hidden"
      />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[9px] uppercase font-bold text-[#f7e7b4] bg-[#d4af37]/10 px-2 py-0.5 rounded-full border border-[#d4af37]/20">
              Wedding Asset
            </span>
            <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              Persistent Storage
            </span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white font-serif-lux">Payment QR Image</h1>
          <p className="text-sm text-purple-200/50">
            Upload your Wedding Payment QR Code image for permanent display and reference across the Admin Portal.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-purple-950/40 p-3 rounded-xl border border-white/5 text-xs text-purple-200">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>Project ID: proj-smartmoyi-2026</span>
        </div>
      </div>

      {/* Error Alert */}
      {errorMsg && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2 animate-fade-in">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Loading Skeleton */}
      {isLoading ? (
        <div className="glass-card border-[#d4af37]/30 p-12 rounded-[20px] shadow-2xl animate-pulse flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-purple-950/60" />
          <div className="h-4 w-48 bg-purple-950/60 rounded" />
          <div className="h-3 w-32 bg-purple-950/40 rounded" />
        </div>
      ) : (
        /* Main Glass Card */
        <div className="glass-card border-[#d4af37]/30 p-6 md:p-8 rounded-[20px] shadow-2xl space-y-6">
          
          {/* State 1: EMPTY UPLOAD PLACEHOLDER */}
          {!qrAsset ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerFileSelect}
              className={`border-2 border-dashed rounded-[20px] p-10 md:p-14 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center space-y-4 group ${
                isDragging
                  ? "border-[#d4af37] bg-[#d4af37]/15 scale-[1.01]"
                  : "border-[#d4af37]/40 hover:border-[#d4af37] bg-purple-950/20 hover:bg-[#d4af37]/5"
              }`}
            >
              {/* Illustration Icon */}
              <div className="w-20 h-20 rounded-full bg-[#d4af37]/15 border-2 border-[#d4af37]/40 group-hover:border-[#d4af37] flex items-center justify-center text-[#d4af37] shadow-xl transition-all group-hover:scale-110">
                <QrCode className="h-10 w-10" />
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white font-serif-lux">Upload Payment QR Image</h3>
                <p className="text-xs text-purple-200/60 font-light">
                  Drag &amp; drop your Wedding Payment QR image here or tap to select file
                </p>
              </div>

              {/* Upload Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  triggerFileSelect();
                }}
                className="bg-gold-gradient text-purple-950 font-bold px-7 py-3.5 rounded-xl text-xs flex items-center gap-2 shadow-xl hover:scale-105 transition-all border-0 cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                <span>Upload Payment QR Image</span>
              </button>

              {/* Requirements Footer */}
              <div className="pt-4 border-t border-white/5 flex flex-wrap justify-center gap-4 text-[10px] text-purple-300/50 font-sans">
                <span>Supported: <strong className="text-purple-200">PNG • JPG • JPEG • WEBP</strong></span>
                <span>&bull;</span>
                <span>Maximum Size: <strong className="text-purple-200">10 MB</strong></span>
              </div>
            </div>
          ) : (
            /* State 2: PERSISTENT UPLOADED PREVIEW STATE */
            <div className="space-y-6 animate-fade-in">
              
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-purple-950/30 p-6 rounded-2xl border border-white/5">
                
                {/* QR Image Box */}
                <div className="relative aspect-square w-64 rounded-2xl overflow-hidden bg-white border-4 border-[#d4af37] shadow-2xl p-2 shrink-0">
                  <img
                    src={qrAsset.imageUrl}
                    alt="Official Wedding Payment QR"
                    className="w-full h-full object-contain"
                  />
                  <div className="absolute top-3 right-3 bg-emerald-500 text-white rounded-full p-1 shadow-lg">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                </div>

                {/* Metadata Details */}
                <div className="space-y-3 flex-1 text-xs font-sans w-full">
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                      Status: {qrAsset.status} Asset
                    </span>
                    <span className="text-[9px] uppercase font-bold text-[#f7e7b4] bg-[#d4af37]/10 px-2 py-0.5 rounded-md">
                      Priya &amp; Chandru Wedding
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white font-serif-lux">{qrAsset.fileName}</h3>

                  <div className="bg-purple-950/60 p-4 rounded-xl border border-white/5 space-y-2">
                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-purple-300/50">File Size:</span>
                      <span className="font-semibold text-purple-200">{qrAsset.fileSize}</span>
                    </div>

                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-purple-300/50">Uploaded Date:</span>
                      <span className="font-mono text-purple-300">{qrAsset.uploadedDate}</span>
                    </div>

                    <div className="flex justify-between border-b border-white/5 pb-1.5">
                      <span className="text-purple-300/50">Last Updated:</span>
                      <span className="font-mono text-[#f7e7b4]">{qrAsset.lastUpdated}</span>
                    </div>

                    <div className="flex justify-between pt-0.5">
                      <span className="text-purple-300/50">Uploaded By:</span>
                      <span className="font-semibold text-white">{qrAsset.uploadedBy}</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto pt-2">
                <button
                  type="button"
                  onClick={triggerFileSelect}
                  className="flex-1 bg-gold-gradient text-purple-950 font-bold px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition-all border-0 cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Replace QR Image</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex-1 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/30 text-rose-300 font-semibold px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Remove QR Image</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CONFIRMATION MODAL FOR REMOVING QR IMAGE */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-md flex justify-center items-center p-4 no-print">
          <div className="glass-card border-rose-500/40 w-full max-w-md p-6 space-y-5 text-center animate-fade-in">
            <div className="w-14 h-14 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center text-rose-400 mx-auto">
              <AlertTriangle className="h-7 w-7" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white font-serif-lux">Remove Payment QR Image?</h3>
              <p className="text-xs text-purple-200/60 font-light leading-relaxed">
                This will permanently remove the uploaded Payment QR image for this Wedding Project.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-3 rounded-xl border border-white/10 hover:bg-white/5 text-xs font-semibold text-purple-200 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmRemoveQrImage}
                className="flex-1 bg-rose-600 hover:bg-rose-700 text-white font-bold px-4 py-3 rounded-xl text-xs cursor-pointer border-0 shadow-lg"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
