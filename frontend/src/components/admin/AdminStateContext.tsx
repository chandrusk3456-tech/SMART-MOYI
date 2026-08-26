"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from "react";

export type AdminGuest = {
  id: string;
  guestName: string;
  phone: string;
  village: string;
  amount: number;
  paymentMethod: "Cash" | "QR Payment" | "UPI Transfer";
  transactionId: string;
  date: string;
  time: string;
  photoUrl?: string;
  voiceMessage?: string;
  voiceAudioUrl?: string;
  voiceDuration?: string;
  remarks: string;
  status: string;
  qrToken: string;
  createdAt: string;
};

export type WeddingProject = {
  id: string;
  weddingName: string;
  brideName: string;
  groomName: string;
  bridePhoto?: string;
  groomPhoto?: string;
  couplePhoto?: string;
  weddingDate: string;
  weddingTime: string;
  venue: string;
  address: string;
  coverThemeId: string;
  albumThemeId: string;
  lastPageThemeId: string;
  thankYouMessage: string;
  status: "Completed" | "Upcoming" | "Archived";
  guests: AdminGuest[];
  createdAt: string;
  lastUpdated: string;
};

export type AdminAlert = {
  id: string;
  guestName: string;
  amount: number;
  paymentMethod: "QR Payment" | "UPI Transfer";
  transactionId: string;
  date: string;
  time: string;
  weddingName: string;
  brideName: string;
  functionOwner: string;
  functionOwnerMobile: string;
  alertType: string;
  notificationStatus: "Pending" | "Sent" | "Retried" | "Cancelled";
  message: string;
  createdAt: string;
};

export type AdminAuditLog = {
  id: string;
  action: string;
  details: string;
  adminUser: string;
  timestamp: string;
};

export type PersistentQrAsset = {
  weddingId: string;
  projectId: string;
  functionOwnerId: string;
  imageUrl: string;
  fileName: string;
  fileSize: string;
  uploadedBy: string;
  uploadedDate: string;
  lastUpdated: string;
  status: "Active";
};

type AdminContextType = {
  projects: WeddingProject[];
  activeProjectId: string;
  activeProject: WeddingProject;
  guests: AdminGuest[];
  alerts: AdminAlert[];
  auditLogs: AdminAuditLog[];
  qrAsset: PersistentQrAsset | null;
  totalGuests: number;
  totalContributions: number;
  todayContributions: number;
  pendingAlertsCount: number;
  memoryBookEntriesCount: number;
  setActiveProjectId: (id: string) => void;
  createProject: (data: Partial<WeddingProject>) => WeddingProject;
  updateProject: (id: string, data: Partial<WeddingProject>) => void;
  duplicateProject: (id: string) => WeddingProject;
  deleteProject: (id: string) => void;
  addGuestEntry: (guestData: Omit<AdminGuest, "id" | "createdAt" | "qrToken">) => { success: boolean; message?: string; alertCreated: boolean; qrToken?: string };
  updateAlertStatus: (alertId: string, status: "Pending" | "Sent" | "Retried" | "Cancelled") => void;
  isTransactionIdUnique: (txnId: string) => boolean;
  savePersistentQrAsset: (data: { imageUrl: string; fileName: string; fileSize: string; uploadedBy: string; uploadedDate: string; lastUpdated: string }) => void;
  removePersistentQrAsset: () => void;
  findGuestByQrToken: (token: string) => AdminGuest | undefined;
};

const AdminContext = createContext<AdminContextType | undefined>(undefined);

const SEED_GUESTS: AdminGuest[] = [
  {
    id: "g-101",
    guestName: "John David",
    phone: "+91 98765 43210",
    village: "Madurai",
    amount: 5000,
    paymentMethod: "QR Payment",
    transactionId: "UPI23498234",
    date: "25 July 2026",
    time: "5:42 PM",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    voiceMessage: "Wishing a joyous married life to Priya & Chandru!",
    voiceDuration: "00:12",
    remarks: "Scanned QR at reception desk",
    status: "Completed",
    qrToken: "gtoken_johndavid101",
    createdAt: new Date().toISOString()
  },
  {
    id: "g-102",
    guestName: "Meenakshi Sundaram",
    phone: "+91 98456 12301",
    village: "Karaikudi",
    amount: 10000,
    paymentMethod: "UPI Transfer",
    transactionId: "UPI99812455",
    date: "25 July 2026",
    time: "4:15 PM",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    voiceMessage: "May God bless the couple with endless love & prosperity.",
    voiceDuration: "00:18",
    remarks: "Direct GPay transfer to registry",
    status: "Completed",
    qrToken: "gtoken_meenakshi102",
    createdAt: new Date().toISOString()
  },
  {
    id: "g-103",
    guestName: "Shanmugam Pillai",
    phone: "+91 94431 88722",
    village: "Tirunelveli",
    amount: 2500,
    paymentMethod: "Cash",
    transactionId: "CASH_REF_103",
    date: "25 July 2026",
    time: "3:30 PM",
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    remarks: "Handed cash envelope at Moyi Box",
    status: "Completed",
    qrToken: "gtoken_shanmugam103",
    createdAt: new Date().toISOString()
  },
  {
    id: "g-104",
    guestName: "Ramanathan Swamy",
    phone: "+91 97890 11223",
    village: "Chennai",
    amount: 15000,
    paymentMethod: "QR Payment",
    transactionId: "UPI88712399",
    date: "25 July 2026",
    time: "2:10 PM",
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    voiceMessage: "May God bless Priya and Chandru with eternal happiness.",
    voiceDuration: "00:15",
    remarks: "High value contribution via PhonePe QR",
    status: "Completed",
    qrToken: "gtoken_ramanathan104",
    createdAt: new Date().toISOString()
  },
  {
    id: "g-105",
    guestName: "Dr. K. Arumugam",
    phone: "+91 99400 55443",
    village: "Coimbatore",
    amount: 7500,
    paymentMethod: "Cash",
    transactionId: "CASH_REF_105",
    date: "25 July 2026",
    time: "1:45 PM",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    remarks: "Moyi Box cash deposit",
    status: "Completed",
    qrToken: "gtoken_arumugam105",
    createdAt: new Date().toISOString()
  }
];

const SEED_PROJECTS: WeddingProject[] = [
  {
    id: "proj-priya-chandru-2026",
    weddingName: "Priya & Chandru's Wedding",
    brideName: "Priya Ramanathan",
    groomName: "Chandru Sundaram",
    bridePhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    groomPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
    couplePhoto: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80",
    weddingDate: "25 July 2026",
    weddingTime: "9:30 AM",
    venue: "Royal Mahal, Bypass Road",
    address: "Madurai, Tamil Nadu",
    coverThemeId: "cover-1",
    albumThemeId: "south-1",
    lastPageThemeId: "last-1",
    thankYouMessage: "Thank you for being a cherished part of our wedding journey. Your blessings, love, and support have made this celebration unforgettable.",
    status: "Completed",
    guests: SEED_GUESTS,
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })
  },
  {
    id: "proj-ananya-karthik-2026",
    weddingName: "Ananya & Karthik's Wedding",
    brideName: "Ananya Subrahmanian",
    groomName: "Karthik Venkat",
    bridePhoto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
    groomPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
    couplePhoto: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&auto=format&fit=crop&q=80",
    weddingDate: "12 August 2026",
    weddingTime: "10:15 AM",
    venue: "The Leela Palace, MRC Nagar",
    address: "Chennai, Tamil Nadu",
    coverThemeId: "cover-2",
    albumThemeId: "south-2",
    lastPageThemeId: "last-2",
    thankYouMessage: "May Almighty shower everlasting joy and prosperity upon our families. Thank you for gracing our wedding.",
    status: "Upcoming",
    guests: [],
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })
  },
  {
    id: "proj-kavya-vijay-2026",
    weddingName: "Kavya & Vijay's Wedding",
    brideName: "Kavya Natarajan",
    groomName: "Vijay Raghavan",
    bridePhoto: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80",
    groomPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80",
    couplePhoto: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&auto=format&fit=crop&q=80",
    weddingDate: "18 June 2026",
    weddingTime: "8:00 AM",
    venue: "Codissia Trade Center Hall",
    address: "Coimbatore, Tamil Nadu",
    coverThemeId: "cover-3",
    albumThemeId: "south-3",
    lastPageThemeId: "last-3",
    thankYouMessage: "Like lotus blossoms in golden waters, your warm presence makes our union divine.",
    status: "Completed",
    guests: [],
    createdAt: new Date().toISOString(),
    lastUpdated: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })
  }
];

const SEED_ALERTS: AdminAlert[] = [
  {
    id: "alt-201",
    guestName: "John David",
    amount: 5000,
    paymentMethod: "QR Payment",
    transactionId: "UPI23498234",
    date: "25 July 2026",
    time: "5:42 PM",
    weddingName: "Priya & Chandru's Wedding",
    brideName: "Priya",
    functionOwner: "Priya (Bride)",
    functionOwnerMobile: "+91 98456 12301",
    alertType: "Contribution Received",
    notificationStatus: "Pending",
    message: `New Wedding Contribution Received\nGuest: John David\nAmount: ₹5,000\nPayment: QR Payment\nTransaction: UPI23498234\nTime: 5:42 PM\nStatus: Pending`,
    createdAt: new Date().toISOString()
  }
];

const SEED_AUDIT_LOGS: AdminAuditLog[] = [
  {
    id: "aud-301",
    action: "Project Created",
    details: "Initialized Wedding Registry System with Multi-Wedding Project support",
    adminUser: "admin@smartmoyi.com",
    timestamp: "5:42:05 PM"
  }
];

export const AdminStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<WeddingProject[]>(SEED_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>("proj-priya-chandru-2026");

  const [alerts, setAlerts] = useState<AdminAlert[]>(SEED_ALERTS);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLog[]>(SEED_AUDIT_LOGS);
  const [qrAsset, setQrAsset] = useState<PersistentQrAsset | null>(null);

  // Load saved projects registry from localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedProjects = localStorage.getItem("SMART_MOYI_WEDDING_PROJECTS_REGISTRY");
      if (savedProjects) {
        try {
          const parsed: WeddingProject[] = JSON.parse(savedProjects);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setProjects(parsed);
          }
        } catch (e) {
          console.error("Error reading wedding projects registry:", e);
        }
      }

      const savedActiveId = localStorage.getItem("SMART_MOYI_ACTIVE_PROJECT_ID");
      if (savedActiveId) {
        setActiveProjectId(savedActiveId);
      }

      const savedQr = localStorage.getItem("SMART_MOYI_PERSISTENT_QR_IMAGE");
      if (savedQr) {
        try { setQrAsset(JSON.parse(savedQr)); } catch (e) {}
      }
    }
  }, []);

  const saveProjectsToStorage = (newList: WeddingProject[]) => {
    setProjects(newList);
    if (typeof window !== "undefined") {
      localStorage.setItem("SMART_MOYI_WEDDING_PROJECTS_REGISTRY", JSON.stringify(newList));
    }
  };

  const handleSetActiveProjectId = (id: string) => {
    setActiveProjectId(id);
    if (typeof window !== "undefined") {
      localStorage.setItem("SMART_MOYI_ACTIVE_PROJECT_ID", id);
    }
  };

  // Get current active project object
  const activeProject = useMemo(() => {
    return projects.find(p => p.id === activeProjectId) || projects[0] || SEED_PROJECTS[0];
  }, [projects, activeProjectId]);

  // Active guests derived from active project
  const guests = useMemo(() => {
    return activeProject ? activeProject.guests : [];
  }, [activeProject]);

  // Create New Wedding Project (FEATURE 2 & 3)
  const createProject = (data: Partial<WeddingProject>): WeddingProject => {
    const newId = `proj-${Date.now()}`;
    const newProject: WeddingProject = {
      id: newId,
      weddingName: data.weddingName || "New Wedding Project",
      brideName: data.brideName || "Bride",
      groomName: data.groomName || "Groom",
      bridePhoto: data.bridePhoto,
      groomPhoto: data.groomPhoto,
      couplePhoto: data.couplePhoto || "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&auto=format&fit=crop&q=80",
      weddingDate: data.weddingDate || "25 August 2026",
      weddingTime: data.weddingTime || "9:00 AM",
      venue: data.venue || "Wedding Venue, City",
      address: data.address || "Main Road",
      coverThemeId: data.coverThemeId || "cover-1",
      albumThemeId: data.albumThemeId || "south-1",
      lastPageThemeId: data.lastPageThemeId || "last-1",
      thankYouMessage: data.thankYouMessage || "Thank you for being a cherished part of our wedding journey. Your blessings and love make our union eternal.",
      status: data.status || "Upcoming",
      guests: [],
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })
    };

    const updated = [newProject, ...projects];
    saveProjectsToStorage(updated);
    handleSetActiveProjectId(newId);

    setAuditLogs(prev => [
      {
        id: `aud-${Date.now()}`,
        action: "Project Created",
        details: `Created new wedding project: ${newProject.weddingName}`,
        adminUser: "admin@smartmoyi.com",
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);

    return newProject;
  };

  // Edit/Update Wedding Project Details (FEATURE 5 & 11 AUTO SAVE)
  const updateProject = (id: string, data: Partial<WeddingProject>) => {
    const updated = projects.map(p => {
      if (p.id === id) {
        return {
          ...p,
          ...data,
          lastUpdated: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })
        };
      }
      return p;
    });

    saveProjectsToStorage(updated);

    setAuditLogs(prev => [
      {
        id: `aud-${Date.now()}`,
        action: "Project Updated",
        details: `Updated details for project "${data.weddingName || id}"`,
        adminUser: "admin@smartmoyi.com",
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);
  };

  // Duplicate Project (FEATURE 8)
  const duplicateProject = (id: string): WeddingProject => {
    const target = projects.find(p => p.id === id);
    if (!target) return activeProject;

    const dupId = `proj-copy-${Date.now()}`;
    const dupProject: WeddingProject = {
      ...target,
      id: dupId,
      weddingName: `${target.weddingName} (Copy)`,
      guests: [], // Guests are NOT duplicated per requirement
      createdAt: new Date().toISOString(),
      lastUpdated: new Date().toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })
    };

    const updated = [dupProject, ...projects];
    saveProjectsToStorage(updated);

    setAuditLogs(prev => [
      {
        id: `aud-${Date.now()}`,
        action: "Project Duplicated",
        details: `Duplicated template from "${target.weddingName}" to "${dupProject.weddingName}"`,
        adminUser: "admin@smartmoyi.com",
        timestamp: new Date().toLocaleTimeString()
      },
      ...prev
    ]);

    return dupProject;
  };

  // Delete Project (FEATURE 9)
  const deleteProject = (id: string) => {
    const target = projects.find(p => p.id === id);
    const updated = projects.filter(p => p.id !== id);
    saveProjectsToStorage(updated);

    if (activeProjectId === id && updated.length > 0) {
      handleSetActiveProjectId(updated[0].id);
    }

    if (target) {
      setAuditLogs(prev => [
        {
          id: `aud-${Date.now()}`,
          action: "Project Deleted",
          details: `Permanently deleted wedding project "${target.weddingName}"`,
          adminUser: "admin@smartmoyi.com",
          timestamp: new Date().toLocaleTimeString()
        },
        ...prev
      ]);
    }
  };

  const findGuestByQrToken = (token: string) => {
    // Search across all projects
    for (const proj of projects) {
      const g = proj.guests.find(item => item.qrToken === token || item.id === token);
      if (g) return g;
    }
    return guests.find(g => g.qrToken === token || g.id === token);
  };

  const savePersistentQrAsset = (data: { imageUrl: string; fileName: string; fileSize: string; uploadedBy: string; uploadedDate: string; lastUpdated: string }) => {
    const fullAsset: PersistentQrAsset = {
      weddingId: activeProject.id,
      projectId: activeProject.id,
      functionOwnerId: "owner-priya-01",
      status: "Active",
      ...data
    };
    setQrAsset(fullAsset);
    if (typeof window !== "undefined") {
      localStorage.setItem("SMART_MOYI_PERSISTENT_QR_IMAGE", JSON.stringify(fullAsset));
    }
  };

  const removePersistentQrAsset = () => {
    setQrAsset(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("SMART_MOYI_PERSISTENT_QR_IMAGE");
    }
  };

  const isTransactionIdUnique = (txnId: string) => {
    if (!txnId.trim()) return true;
    const existsGuest = guests.some(g => g.transactionId.toLowerCase() === txnId.toLowerCase().trim());
    const existsAlert = alerts.some(a => a.transactionId.toLowerCase() === txnId.toLowerCase().trim());
    return !existsGuest && !existsAlert;
  };

  const addGuestEntry = (guestData: Omit<AdminGuest, "id" | "createdAt" | "qrToken">) => {
    if (guestData.transactionId && !isTransactionIdUnique(guestData.transactionId)) {
      return {
        success: false,
        message: `Transaction ID "${guestData.transactionId}" already exists! Please use a unique Transaction ID.`,
        alertCreated: false
      };
    }

    const newGuestId = `g-${Date.now()}`;
    const generatedQrToken = `gtoken_${Math.random().toString(36).substring(2, 10)}${Date.now().toString(36)}`;

    const newGuest: AdminGuest = {
      ...guestData,
      id: newGuestId,
      qrToken: generatedQrToken,
      createdAt: new Date().toISOString()
    };

    // Append to current active project's guests
    const updatedGuests = [newGuest, ...guests];
    updateProject(activeProjectId, { guests: updatedGuests });

    let alertCreated = false;

    if (guestData.paymentMethod === "QR Payment" || guestData.paymentMethod === "UPI Transfer") {
      alertCreated = true;
      const newAlert: AdminAlert = {
        id: `alt-${Date.now()}`,
        guestName: guestData.guestName,
        amount: guestData.amount,
        paymentMethod: guestData.paymentMethod,
        transactionId: guestData.transactionId,
        date: guestData.date,
        time: guestData.time,
        weddingName: activeProject.weddingName,
        brideName: activeProject.brideName,
        functionOwner: `${activeProject.brideName} (Bride)`,
        functionOwnerMobile: "+91 98456 12301",
        alertType: "Contribution Received",
        notificationStatus: "Pending",
        message: `New Wedding Contribution Received\nGuest: ${guestData.guestName}\nAmount: ₹${guestData.amount.toLocaleString("en-IN")}\nPayment: ${guestData.paymentMethod}\nTransaction: ${guestData.transactionId}\nTime: ${guestData.time}\nStatus: Pending`,
        createdAt: new Date().toISOString()
      };
      setAlerts(prev => [newAlert, ...prev]);
    }

    const nowTime = new Date().toLocaleTimeString();
    const photoTag = guestData.photoUrl ? " [Photo Captured]" : "";
    const voiceTag = guestData.voiceMessage ? " [Voice Note Recorded]" : "";

    const newLogs: AdminAuditLog[] = [
      {
        id: `aud-${Date.now()}-1`,
        action: "Guest Created",
        details: `Saved entry in "${activeProject.weddingName}"${photoTag}${voiceTag}: ${guestData.guestName} (${guestData.village}) - ₹${guestData.amount.toLocaleString("en-IN")} [${guestData.paymentMethod}]`,
        adminUser: "admin@smartmoyi.com",
        timestamp: nowTime
      }
    ];

    setAuditLogs(prev => [...newLogs, ...prev]);

    return {
      success: true,
      alertCreated,
      qrToken: generatedQrToken
    };
  };

  const updateAlertStatus = (alertId: string, status: "Pending" | "Sent" | "Retried" | "Cancelled") => {
    setAlerts(prev =>
      prev.map(a => {
        if (a.id === alertId) {
          const updatedMessage = a.message.replace(/Status: (Pending|Sent|Retried|Cancelled)/, `Status: ${status}`);
          return {
            ...a,
            notificationStatus: status,
            message: updatedMessage
          };
        }
        return a;
      })
    );
  };

  const totalGuests = guests.length;
  const totalContributions = guests.reduce((sum, g) => sum + g.amount, 0);
  const todayContributions = guests.reduce((sum, g) => sum + g.amount, 0);
  const pendingAlertsCount = alerts.filter(a => a.notificationStatus === "Pending").length;
  const memoryBookEntriesCount = guests.length;

  return (
    <AdminContext.Provider
      value={{
        projects,
        activeProjectId,
        activeProject,
        guests,
        alerts,
        auditLogs,
        qrAsset,
        totalGuests,
        totalContributions,
        todayContributions,
        pendingAlertsCount,
        memoryBookEntriesCount,
        setActiveProjectId: handleSetActiveProjectId,
        createProject,
        updateProject,
        duplicateProject,
        deleteProject,
        addGuestEntry,
        updateAlertStatus,
        isTransactionIdUnique,
        savePersistentQrAsset,
        removePersistentQrAsset,
        findGuestByQrToken
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdminState = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdminState must be used within an AdminStateProvider");
  }
  return context;
};
