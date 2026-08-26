"use client";

import React, { useState, useRef, useEffect } from "react";
import { useAdminState } from "./AdminStateContext";
import { 
  User, 
  Phone, 
  MapPin, 
  Coins, 
  Hash, 
  Calendar, 
  Clock, 
  Camera, 
  Mic, 
  FileText, 
  Plus, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ShieldCheck, 
  BellRing,
  BookOpen,
  RefreshCw,
  Trash2,
  Play,
  Pause,
  RotateCcw,
  Video,
  X,
  Check,
  Square,
  QrCode
} from "lucide-react";

export default function AdminGuestEntry() {
  const { addGuestEntry, isTransactionIdUnique, qrAsset } = useAdminState();

  // Form Fields
  const [guestName, setGuestName] = useState("");
  const [phone, setPhone] = useState("");
  const [village, setVillage] = useState("");
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"Cash" | "QR Payment" | "UPI Transfer">("QR Payment");
  const [transactionId, setTransactionId] = useState(`UPI${Math.floor(Math.random() * 89999999 + 10000000)}`);
  const [date, setDate] = useState("25 July 2026");
  const [time, setTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  const [remarks, setRemarks] = useState("");
  const [status, setStatus] = useState("Completed");

  // Feature 1: Live Photo Capture State
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [cameraSnapshot, setCameraSnapshot] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Feature 2: Live Voice Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [isRecordingPaused, setIsRecordingPaused] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [recordedAudioDuration, setRecordedAudioDuration] = useState("00:00");
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingTimerRef = useRef<NodeJS.Timeout | null>(null);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  // Toast Notifications
  const [toastText, setToastText] = useState<string | null>(null);
  const [txnWarning, setTxnWarning] = useState<string | null>(null);
  const [successModalData, setSuccessModalData] = useState<{
    guestName: string;
    amount: number;
    paymentMethod: string;
    transactionId: string;
    alertCreated: boolean;
    photoCaptured: boolean;
    voiceRecorded: boolean;
  } | null>(null);

  // Toast helper
  const triggerToast = (msg: string) => {
    setToastText(msg);
    setTimeout(() => setToastText(null), 3500);
  };

  // Payment method change -> Auto transaction ID generator
  const handlePaymentMethodChange = (method: "Cash" | "QR Payment" | "UPI Transfer") => {
    setPaymentMethod(method);
    if (method === "Cash") {
      setTransactionId(`CASH_REF_${Math.floor(Math.random() * 899 + 100)}`);
    } else if (method === "QR Payment") {
      setTransactionId(`QR_${Math.floor(Math.random() * 89999999 + 10000000)}`);
    } else {
      setTransactionId(`UPI${Math.floor(Math.random() * 89999999 + 10000000)}`);
    }
  };

  const handleTxnIdChange = (val: string) => {
    setTransactionId(val);
    if (val.trim() && !isTransactionIdUnique(val.trim())) {
      setTxnWarning(`Warning: Transaction ID "${val}" is already registered.`);
    } else {
      setTxnWarning(null);
    }
  };

  // -------------------------------------------------------------
  // FEATURE 1: LIVE GUEST PHOTO CAPTURE LOGIC
  // -------------------------------------------------------------
  const openCameraModal = async () => {
    setCameraError(null);
    setCameraSnapshot(null);
    setIsCameraModalOpen(true);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: "user" }
      });
      setCameraStream(stream);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error("Camera access error:", err);
      setCameraError("Camera access denied or device not found. Please enable webcam permissions.");
    }
  };

  const closeCameraModal = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop());
    }
    setCameraStream(null);
    setCameraSnapshot(null);
    setIsCameraModalOpen(false);
  };

  const takePhotoSnapshot = () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 400;

    const minDim = Math.min(video.videoWidth, video.videoHeight);
    const startX = (video.videoWidth - minDim) / 2;
    const startY = (video.videoHeight - minDim) / 2;

    ctx.drawImage(video, startX, startY, minDim, minDim, 0, 0, 400, 400);

    const base64Img = canvas.toDataURL("image/jpeg", 0.85);
    setCameraSnapshot(base64Img);
  };

  const retakePhoto = () => {
    setCameraSnapshot(null);
  };

  const confirmCapturedPhoto = () => {
    if (cameraSnapshot) {
      setCapturedPhoto(cameraSnapshot);
      triggerToast("📷 Photo captured successfully");
    }
    closeCameraModal();
  };

  const removePhoto = () => {
    setCapturedPhoto(null);
  };

  // -------------------------------------------------------------
  // FEATURE 2: LIVE VOICE MESSAGE RECORDING LOGIC
  // -------------------------------------------------------------
  useEffect(() => {
    if (isRecording && !isRecordingPaused) {
      recordingTimerRef.current = setInterval(() => {
        setRecordingSeconds(prev => {
          if (prev >= 59) {
            stopVoiceRecording();
            return 60;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    }
    return () => {
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
    };
  }, [isRecording, isRecordingPaused]);

  const startVoiceRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: "audio/webm" });
        const audioUrl = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(audioUrl);

        const mins = Math.floor(recordingSeconds / 60);
        const secs = recordingSeconds % 60;
        const durStr = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
        setRecordedAudioDuration(durStr || "00:15");

        stream.getTracks().forEach(track => track.stop());
        triggerToast("🎤 Voice message recorded");
      };

      mediaRecorder.start();
      setIsRecording(true);
      setIsRecordingPaused(false);
      setRecordingSeconds(0);
    } catch (err) {
      console.error("Microphone access error:", err);
      simulateVoiceRecording();
    }
  };

  const simulateVoiceRecording = () => {
    setIsRecording(true);
    setRecordingSeconds(0);
    let sec = 0;
    const simTimer = setInterval(() => {
      sec += 1;
      setRecordingSeconds(sec);
      if (sec >= 5) {
        clearInterval(simTimer);
        setIsRecording(false);
        setRecordedAudioDuration("00:05");
        setRecordedAudioUrl("SIMULATED_AUDIO");
        triggerToast("🎤 Voice message recorded (Simulated)");
      }
    }, 1000);
  };

  const pauseVoiceRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      if (isRecordingPaused) {
        mediaRecorderRef.current.resume();
        setIsRecordingPaused(false);
      } else {
        mediaRecorderRef.current.pause();
        setIsRecordingPaused(true);
      }
    }
  };

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
    setIsRecordingPaused(false);
  };

  const deleteRecordedVoice = () => {
    if (isPlayingAudio && audioElementRef.current) {
      audioElementRef.current.pause();
    }
    setRecordedAudioUrl(null);
    setIsPlayingAudio(false);
    setRecordingSeconds(0);
  };

  const togglePlayRecordedAudio = () => {
    if (!recordedAudioUrl) return;

    if (recordedAudioUrl === "SIMULATED_AUDIO") {
      setIsPlayingAudio(!isPlayingAudio);
      if (!isPlayingAudio) {
        setTimeout(() => setIsPlayingAudio(false), 3000);
      }
      return;
    }

    if (!audioElementRef.current) {
      audioElementRef.current = new Audio(recordedAudioUrl);
      audioElementRef.current.onended = () => setIsPlayingAudio(false);
    }

    if (isPlayingAudio) {
      audioElementRef.current.pause();
      setIsPlayingAudio(false);
    } else {
      audioElementRef.current.play();
      setIsPlayingAudio(true);
    }
  };

  const formatTimer = (totalSecs: number) => {
    const m = Math.floor(totalSecs / 60);
    const s = totalSecs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // -------------------------------------------------------------
  // SAVE ENTRY WORKFLOW
  // -------------------------------------------------------------
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !amount) return;

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) return;

    if (transactionId && !isTransactionIdUnique(transactionId)) {
      setTxnWarning(`Cannot Save: Transaction ID "${transactionId}" is already used.`);
      return;
    }

    const currentTimeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const photoFinal = capturedPhoto || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80";

    const result = addGuestEntry({
      guestName,
      phone: phone || "+91 98765 43210",
      village: village || "Madurai",
      amount: parsedAmount,
      paymentMethod,
      transactionId: transactionId || `TXN_${Date.now()}`,
      date,
      time: currentTimeStr,
      photoUrl: photoFinal,
      voiceMessage: recordedAudioUrl ? "Voice note recorded by guest" : undefined,
      voiceAudioUrl: recordedAudioUrl || undefined,
      voiceDuration: recordedAudioDuration,
      remarks: remarks || "Logged via Admin Portal",
      status
    });

    if (result.success) {
      triggerToast("✅ Guest entry saved successfully");
      setTimeout(() => triggerToast("📖 Memory Book updated"), 1200);
      if (result.alertCreated) {
        setTimeout(() => triggerToast("🔔 Alert queued successfully"), 2400);
      }

      setSuccessModalData({
        guestName,
        amount: parsedAmount,
        paymentMethod,
        transactionId: transactionId || `TXN_${Date.now()}`,
        alertCreated: result.alertCreated,
        photoCaptured: Boolean(capturedPhoto),
        voiceRecorded: Boolean(recordedAudioUrl)
      });

      setGuestName("");
      setPhone("");
      setVillage("");
      setAmount("");
      setRemarks("");
      setCapturedPhoto(null);
      deleteRecordedVoice();
      setTxnWarning(null);
      setTransactionId(`UPI${Math.floor(Math.random() * 89999999 + 10000000)}`);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl relative">
      {/* Toast Notification Banner */}
      {toastText && (
        <div className="fixed top-6 right-6 z-[10000] bg-[#140f23] border border-[#d4af37] text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 text-xs font-semibold animate-fade-in no-print">
          <Sparkles className="h-4 w-4 text-[#d4af37]" />
          <span>{toastText}</span>
        </div>
      )}

      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-950/60 via-[#140f23] to-black border border-[#d4af37]/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[9px] uppercase font-bold text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20">
              Admin Exclusive Portal
            </span>
            <span className="text-[9px] uppercase font-bold text-[#f7e7b4] bg-[#d4af37]/10 px-2 py-0.5 rounded-full border border-[#d4af37]/20">
              Live Media Recording Active
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white font-serif-lux">New Guest Contribution Form</h2>
          <p className="text-xs text-purple-200/50">
            Capture live webcam photos &amp; WhatsApp-style audio voice notes directly into the Guest Entry
          </p>
        </div>

        <div className="flex items-center gap-2 bg-purple-950/40 p-3 rounded-xl border border-white/5 text-xs text-purple-200">
          <ShieldCheck className="h-4 w-4 text-emerald-400" />
          <span>Created By: admin@smartmoyi.com</span>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 border-white/10 space-y-6">
        <h3 className="text-base font-bold text-[#f7e7b4] font-serif-lux flex items-center gap-2">
          <Plus className="h-4.5 w-4.5 text-[#d4af37]" />
          <span>Guest Registration &amp; Media Entry</span>
        </h3>

        {txnWarning && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{txnWarning}</span>
          </div>
        )}

        {/* Persistent QR Asset Reference Box */}
        {qrAsset && (paymentMethod === "QR Payment" || paymentMethod === "UPI Transfer") && (
          <div className="p-4 rounded-xl bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-between gap-4 animate-fade-in font-sans text-xs">
            <div className="flex items-center space-x-3">
              <img
                src={qrAsset.imageUrl}
                alt="Active Payment QR"
                className="w-12 h-12 rounded-lg object-contain bg-white border border-[#d4af37] p-0.5 shrink-0"
              />
              <div>
                <span className="text-[9px] uppercase font-bold text-[#f7e7b4] block">Persistent Payment QR Loaded</span>
                <p className="font-bold text-white text-xs">{qrAsset.fileName}</p>
                <p className="text-[9px] text-purple-200/60">Updated: {qrAsset.lastUpdated} &bull; {qrAsset.fileSize}</p>
              </div>
            </div>

            <span className="text-[9px] uppercase font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20 shrink-0">
              Active Reference QR
            </span>
          </div>
        )}

        {/* Media Capture Top Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-purple-950/30 p-5 rounded-2xl border border-white/5">
          
          {/* FEATURE 1: LIVE GUEST PHOTO CAPTURE */}
          <div className="space-y-3">
            <label className="block text-[10px] uppercase font-bold text-[#f7e7b4] tracking-wider flex items-center gap-1.5">
              <Camera className="h-3.5 w-3.5 text-[#d4af37]" />
              <span>Capture Guest Photo (Webcam)</span>
            </label>

            {!capturedPhoto ? (
              <button
                type="button"
                onClick={openCameraModal}
                className="w-full py-4 border-2 border-dashed border-[#d4af37]/40 hover:border-[#d4af37] bg-purple-950/40 hover:bg-[#d4af37]/10 rounded-xl text-xs font-bold text-[#f7e7b4] flex items-center justify-center gap-2 transition-all cursor-pointer group"
              >
                <Camera className="h-4 w-4 text-[#d4af37] group-hover:scale-110 transition-transform" />
                <span>📷 Capture Photo</span>
              </button>
            ) : (
              <div className="flex items-center gap-4 bg-purple-950/60 p-3 rounded-xl border border-[#d4af37]/30">
                <div className="relative shrink-0">
                  <img
                    src={capturedPhoto}
                    alt="Captured Guest"
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#d4af37]"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 shadow">
                    <Check className="h-3 w-3" />
                  </div>
                </div>

                <div className="flex-1 space-y-1">
                  <p className="text-xs font-bold text-white">Live Photo Saved</p>
                  <p className="text-[9px] text-emerald-400 font-semibold">Auto-compressed portrait</p>
                  
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={openCameraModal}
                      className="text-[10px] text-[#f7e7b4] hover:underline bg-transparent border-0 cursor-pointer flex items-center gap-1"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Retake</span>
                    </button>

                    <button
                      type="button"
                      onClick={removePhoto}
                      className="text-[10px] text-rose-400 hover:underline bg-transparent border-0 cursor-pointer flex items-center gap-1"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* FEATURE 2: LIVE VOICE MESSAGE RECORDING */}
          <div className="space-y-3">
            <label className="block text-[10px] uppercase font-bold text-[#f7e7b4] tracking-wider flex items-center gap-1.5">
              <Mic className="h-3.5 w-3.5 text-[#d4af37]" />
              <span>Record Guest Voice Message</span>
            </label>

            {!isRecording && !recordedAudioUrl && (
              <button
                type="button"
                onClick={startVoiceRecording}
                className="w-full py-4 border border-purple-500/30 hover:border-[#d4af37] bg-purple-950/40 hover:bg-purple-900/40 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 transition-all cursor-pointer group"
              >
                <div className="w-3 h-3 rounded-full bg-rose-500 group-hover:scale-125 transition-transform" />
                <span>🎤 Record Voice Note</span>
              </button>
            )}

            {/* Recording Controls */}
            {isRecording && (
              <div className="bg-purple-950/80 p-3.5 rounded-xl border border-rose-500/40 space-y-3 animate-fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-rose-500 animate-ping" />
                    <span className="text-xs font-bold text-rose-400 uppercase tracking-wider">
                      {isRecordingPaused ? "PAUSED" : "RECORDING..."}
                    </span>
                  </div>

                  <span className="font-mono text-xs font-bold text-white bg-black/60 px-2.5 py-1 rounded-md">
                    {formatTimer(recordingSeconds)} / 01:00
                  </span>
                </div>

                {/* Animated Waveform */}
                <div className="flex items-center justify-center space-x-1.5 h-6">
                  <span className="w-1 h-3 bg-[#d4af37] animate-bounce [animation-delay:0.1s]" />
                  <span className="w-1 h-5 bg-[#d4af37] animate-bounce [animation-delay:0.3s]" />
                  <span className="w-1 h-2 bg-[#d4af37] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1 h-6 bg-[#d4af37] animate-bounce [animation-delay:0.4s]" />
                  <span className="w-1 h-4 bg-[#d4af37] animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1 h-5 bg-[#d4af37] animate-bounce [animation-delay:0.25s]" />
                </div>

                {/* Controls */}
                <div className="flex gap-2 justify-center">
                  <button
                    type="button"
                    onClick={pauseVoiceRecording}
                    className="px-3 py-1.5 rounded-lg bg-purple-900/60 hover:bg-purple-900 border border-white/10 text-xs font-semibold text-purple-200 cursor-pointer"
                  >
                    {isRecordingPaused ? "Resume" : "Pause"}
                  </button>

                  <button
                    type="button"
                    onClick={stopVoiceRecording}
                    className="px-4 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-xs font-bold text-white cursor-pointer border-0 flex items-center gap-1"
                  >
                    <Square className="h-3 w-3 fill-white" />
                    <span>Stop &amp; Save</span>
                  </button>
                </div>
              </div>
            )}

            {/* Recorded Audio Player */}
            {recordedAudioUrl && !isRecording && (
              <div className="bg-purple-950/60 p-3 rounded-xl border border-emerald-500/30 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={togglePlayRecordedAudio}
                  className="w-10 h-10 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-400 flex items-center justify-center cursor-pointer shrink-0"
                >
                  {isPlayingAudio ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">Guest Audio Note</span>
                    <span className="font-mono text-[10px] text-purple-300">{recordedAudioDuration}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1 mt-1.5">
                    {isPlayingAudio ? (
                      <div className="flex items-center space-x-1 h-3">
                        <span className="w-1 h-2 bg-emerald-400 animate-bounce" />
                        <span className="w-1 h-3 bg-emerald-400 animate-bounce [animation-delay:0.2s]" />
                        <span className="w-1 h-1.5 bg-emerald-400 animate-bounce [animation-delay:0.1s]" />
                        <span className="w-1 h-2.5 bg-emerald-400 animate-bounce [animation-delay:0.3s]" />
                      </div>
                    ) : (
                      <span className="text-[10px] text-emerald-400 font-semibold">Ready to play</span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={startVoiceRecording}
                    title="Re-record"
                    className="p-2 rounded-lg bg-purple-900/40 hover:bg-purple-900 text-purple-200 border border-white/5 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={deleteRecordedVoice}
                    title="Delete"
                    className="p-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/10 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Standard Form Input Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div>
            <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Guest Name *</label>
            <div className="relative">
              <User className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
              <input 
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="E.g., John David"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
              <input 
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Address / Village</label>
            <div className="relative">
              <MapPin className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
              <input 
                type="text"
                value={village}
                onChange={(e) => setVillage(e.target.value)}
                placeholder="E.g., Madurai"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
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
                min={1}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="5000"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60 font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Payment Method *</label>
            <select
              value={paymentMethod}
              onChange={(e) => handlePaymentMethodChange(e.target.value as any)}
              className="w-full bg-[#170e30] border border-white/10 rounded-xl px-4 py-3 text-xs text-purple-200 focus:outline-none focus:border-[#d4af37]/60 font-semibold"
            >
              <option value="Cash">Cash (Moi Box - No Alert)</option>
              <option value="QR Payment">QR Payment (Auto Alert Queue)</option>
              <option value="UPI Transfer">UPI Transfer (Auto Alert Queue)</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Transaction ID *</label>
            <div className="relative">
              <Hash className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
              <input 
                type="text"
                required
                value={transactionId}
                onChange={(e) => handleTxnIdChange(e.target.value)}
                placeholder="UPI23498234"
                className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white font-mono focus:outline-none focus:border-[#d4af37]/60"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-[10px] uppercase font-bold text-purple-300/60 mb-1.5">Remarks / Admin Notes</label>
          <div className="relative">
            <FileText className="absolute left-3.5 top-3.5 h-4 w-4 text-purple-300/40" />
            <input 
              type="text"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="E.g., Special blessings envelope"
              className="w-full bg-purple-950/40 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-xs text-white focus:outline-none focus:border-[#d4af37]/60"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-2">
          <button 
            type="submit"
            className="bg-gold-gradient text-purple-950 font-bold px-9 py-3.5 rounded-xl text-xs flex items-center gap-2 shadow-xl hover:scale-105 transition-all border-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Save Entry</span>
          </button>
        </div>
      </form>

      {/* WEBCAM CAPTURE MODAL */}
      {isCameraModalOpen && (
        <div className="fixed inset-0 z-[10000] bg-black/85 backdrop-blur-md flex justify-center items-center p-4 no-print">
          <div className="glass-card border-[#d4af37]/40 w-full max-w-md p-6 space-y-5 text-center animate-fade-in relative">
            <button
              onClick={closeCameraModal}
              className="absolute top-4 right-4 text-purple-300/40 hover:text-white bg-transparent border-0 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div>
              <h3 className="text-lg font-bold text-white font-serif-lux">Live Guest Photo Capture</h3>
              <p className="text-xs text-purple-200/50">Align face inside the center frame &amp; capture portrait</p>
            </div>

            {cameraError ? (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {cameraError}
              </div>
            ) : !cameraSnapshot ? (
              <div className="relative w-full aspect-square bg-black rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-8 border-2 border-dashed border-[#d4af37]/60 rounded-full pointer-events-none flex items-center justify-center">
                  <span className="text-[10px] uppercase font-bold text-[#f7e7b4] bg-black/60 px-2 py-0.5 rounded">Align Face Here</span>
                </div>
              </div>
            ) : (
              <div className="relative w-full aspect-square bg-black rounded-2xl overflow-hidden border-2 border-[#d4af37]">
                <img src={cameraSnapshot} alt="Snapshot Preview" className="w-full h-full object-cover" />
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow">
                  ✓ Photo Captured
                </div>
              </div>
            )}

            <canvas ref={canvasRef} className="hidden" />

            {!cameraError && (
              <div className="flex gap-3 justify-center pt-2">
                {!cameraSnapshot ? (
                  <button
                    type="button"
                    onClick={takePhotoSnapshot}
                    className="bg-gold-gradient text-purple-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer border-0 shadow-lg"
                  >
                    <Camera className="h-4 w-4" />
                    <span>Capture</span>
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={retakePhoto}
                      className="px-4 py-2.5 rounded-xl bg-purple-950/60 hover:bg-purple-900 border border-white/10 text-xs font-semibold text-purple-200 cursor-pointer flex items-center gap-1.5"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Retake</span>
                    </button>

                    <button
                      type="button"
                      onClick={confirmCapturedPhoto}
                      className="bg-gold-gradient text-purple-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer border-0 shadow-lg"
                    >
                      <Check className="h-4 w-4" />
                      <span>Confirm Photo</span>
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUCCESS CONFIRMATION MODAL */}
      {successModalData && (
        <div className="fixed inset-0 z-[10000] bg-black/80 backdrop-blur-md flex justify-center items-center p-4 no-print">
          <div className="glass-card border-[#d4af37]/40 w-full max-w-lg p-6 md:p-8 space-y-6 text-center animate-fade-in">
            <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="h-7 w-7" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white font-serif-lux">Guest Entry Saved Successfully</h3>
              <p className="text-xs text-purple-200/50">Media captured and synced across Memory Book &amp; Alert Configs</p>
            </div>

            <div className="bg-purple-950/40 border border-white/10 p-5 rounded-2xl space-y-3 text-left font-sans text-xs">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-purple-300/50">Guest Name:</span>
                <span className="font-bold text-white">{successModalData.guestName}</span>
              </div>

              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-purple-300/50">Amount:</span>
                <span className="font-bold text-[#f7e7b4]">₹{successModalData.amount.toLocaleString("en-IN")}</span>
              </div>

              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-purple-300/50">Media Captured:</span>
                <span className="font-semibold text-emerald-400">
                  {successModalData.photoCaptured ? "📷 Webcam Photo" : "Standard Avatar"}
                  {successModalData.voiceRecorded ? " & 🎤 Voice Note" : ""}
                </span>
              </div>

              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-purple-300/50">Payment Method:</span>
                <span className="font-semibold text-purple-200">{successModalData.paymentMethod}</span>
              </div>

              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-purple-300/50">Transaction ID:</span>
                <span className="font-mono text-purple-300">{successModalData.transactionId}</span>
              </div>

              <div className="pt-2 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400">
                  <BookOpen className="h-4 w-4" />
                  <span className="font-semibold">Memory Book: Auto-Updated</span>
                </div>

                {successModalData.alertCreated ? (
                  <div className="flex items-center gap-2 text-[#f7e7b4] bg-[#d4af37]/10 p-2.5 rounded-xl border border-[#d4af37]/20">
                    <BellRing className="h-4 w-4 text-[#d4af37] animate-bounce" />
                    <span>Alert Configs: <strong>Pending Bride Notification Queued</strong></span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-purple-300/50 bg-purple-950/20 p-2.5 rounded-xl border border-white/5">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Cash Payment: <strong>Alert Config Skipped</strong></span>
                  </div>
                )}
              </div>
            </div>

            <button
              onClick={() => setSuccessModalData(null)}
              className="bg-gold-gradient text-purple-950 font-bold w-full py-3 rounded-xl text-xs cursor-pointer border-0 shadow-md"
            >
              Continue Work
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
