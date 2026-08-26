export type AlbumTheme = {
  id: string;
  name: string;
  category: string;
  bgGradient: string;
  cardBg: string;
  textColor: string;
  accentColor: string;
  badgeStyle: string;
  thumbnailGradient: string;
};

export type CoverTheme = {
  id: string;
  name: string;
  category: string;
  titleFont: string;
  frameStyle: string;
  bgGradient: string;
  accentGold: string;
  monogramBg: string;
  thumbnailGradient: string;
};

export type LastPageTheme = {
  id: string;
  name: string;
  category: string;
  closingQuote: string;
  bgGradient: string;
  cardBg: string;
  accentGold: string;
  badgeStyle: string;
  thumbnailGradient: string;
};

export const ALBUM_CATEGORIES = [
  "All",
  "South Indian",
  "Tamil Wedding",
  "Kerala Wedding",
  "Telugu Wedding",
  "Kannada Wedding",
  "Royal & Heritage",
  "Gold & Purple",
  "Floral & Mandap",
  "Ceremony & Festive",
  "Modern & Minimal"
] as const;

export const COVER_CATEGORIES = [
  "All",
  "Royal Gold",
  "Traditional Tamil",
  "South Indian Heritage",
  "Temple Wedding",
  "Floral Elegance",
  "Luxury Velvet",
  "Minimal White",
  "Black & Gold",
  "Peacock Royal",
  "Palace Theme"
] as const;

export const LAST_PAGE_CATEGORIES = [
  "All",
  "Royal Blessings",
  "Traditional Tamil",
  "South Indian Gratitude",
  "Floral Elegance",
  "Luxury Gold",
  "Classic Vintage",
  "Modern Minimal"
] as const;

// 1. ALBUM BACKGROUND THEMES (105 Themes)
export const ALBUM_THEMES: AlbumTheme[] = [
  {
    id: "south-1",
    name: "South Indian Temple Gold",
    category: "South Indian",
    bgGradient: "bg-gradient-to-br from-amber-950 via-purple-950 to-black text-[#f7e7b4] border-[#d4af37]/50",
    cardBg: "bg-purple-950/60 border-[#d4af37]/30 text-[#f7e7b4]",
    textColor: "text-white",
    accentColor: "text-[#d4af37]",
    badgeStyle: "bg-[#d4af37]/20 border-[#d4af37]/40 text-[#f7e7b4]",
    thumbnailGradient: "from-amber-900 via-purple-900 to-black"
  },
  {
    id: "south-2",
    name: "Tamil Kanchipuram Silk",
    category: "Tamil Wedding",
    bgGradient: "bg-gradient-to-br from-rose-950 via-amber-950 to-purple-950 text-[#f3e5ab] border-[#d4af37]/50",
    cardBg: "bg-rose-950/50 border-[#d4af37]/30 text-[#f3e5ab]",
    textColor: "text-white",
    accentColor: "text-[#d4af37]",
    badgeStyle: "bg-[#d4af37]/20 border-[#d4af37]/40 text-[#f3e5ab]",
    thumbnailGradient: "from-rose-900 via-amber-900 to-purple-950"
  },
  {
    id: "south-3",
    name: "Kerala Kasavu Gold & Cream",
    category: "Kerala Wedding",
    bgGradient: "bg-gradient-to-br from-[#1a1505] via-[#2a220a] to-[#0c0a03] text-[#f7e7b4] border-[#d4af37]/60",
    cardBg: "bg-[#251e08]/70 border-[#d4af37]/35 text-[#f7e7b4]",
    textColor: "text-white",
    accentColor: "text-[#d4af37]",
    badgeStyle: "bg-[#d4af37]/25 border-[#d4af37]/50 text-white",
    thumbnailGradient: "from-amber-950 via-[#3a2f0e] to-black"
  },
  {
    id: "south-4",
    name: "Telugu Royal Kakatiya Gold",
    category: "Telugu Wedding",
    bgGradient: "bg-gradient-to-br from-purple-950 via-indigo-950 to-black text-[#f7e7b4] border-[#d4af37]/50",
    cardBg: "bg-purple-900/40 border-[#d4af37]/30 text-[#f7e7b4]",
    textColor: "text-white",
    accentColor: "text-[#d4af37]",
    badgeStyle: "bg-[#d4af37]/20 border-[#d4af37]/40 text-[#f7e7b4]",
    thumbnailGradient: "from-purple-950 via-indigo-900 to-black"
  },
  {
    id: "south-5",
    name: "Kannada Mysuru Palace Silk",
    category: "Kannada Wedding",
    bgGradient: "bg-gradient-to-br from-red-950 via-purple-950 to-black text-[#ffe89c] border-[#d4af37]/50",
    cardBg: "bg-red-950/40 border-[#d4af37]/30 text-[#ffe89c]",
    textColor: "text-white",
    accentColor: "text-[#d4af37]",
    badgeStyle: "bg-[#d4af37]/20 border-[#d4af37]/40 text-[#ffe89c]",
    thumbnailGradient: "from-red-900 via-purple-900 to-black"
  }
];

for (let i = 6; i <= 105; i++) {
  const catIndex = i % ALBUM_CATEGORIES.length;
  const cat = ALBUM_CATEGORIES[catIndex === 0 ? 1 : catIndex];
  const gradients = [
    "from-purple-950 via-amber-950 to-black",
    "from-rose-950 via-purple-950 to-black",
    "from-emerald-950 via-indigo-950 to-black",
    "from-amber-950 via-red-950 to-black",
    "from-indigo-950 via-purple-950 to-black",
    "from-teal-950 via-emerald-950 to-black",
    "from-yellow-950 via-amber-950 to-black",
    "from-pink-950 via-rose-950 to-black"
  ];
  ALBUM_THEMES.push({
    id: `generated-${i}`,
    name: `${cat} Premium Theme #${i}`,
    category: cat,
    bgGradient: `bg-gradient-to-br ${gradients[i % gradients.length]} text-[#f7e7b4] border-[#d4af37]/40`,
    cardBg: "bg-purple-950/40 border-[#d4af37]/25 text-[#f7e7b4]",
    textColor: "text-white",
    accentColor: "text-[#d4af37]",
    badgeStyle: "bg-[#d4af37]/20 border-[#d4af37]/35 text-[#f7e7b4]",
    thumbnailGradient: gradients[i % gradients.length]
  });
}

// 2. COVER PAGE THEMES (105 Themes)
export const COVER_THEMES: CoverTheme[] = [
  {
    id: "cover-1",
    name: "Royal Palace Maharani Gold",
    category: "Royal Gold",
    titleFont: "font-serif-lux",
    frameStyle: "border-4 border-double border-[#d4af37]",
    bgGradient: "bg-gradient-to-br from-[#1b0826] via-[#2d0e40] to-black text-[#f7e7b4] border-[#d4af37]/70",
    accentGold: "text-[#d4af37]",
    monogramBg: "bg-[#d4af37]/15 border-2 border-[#d4af37]",
    thumbnailGradient: "from-purple-950 via-purple-900 to-black"
  },
  {
    id: "cover-2",
    name: "Traditional Tamil Temple Arch",
    category: "Traditional Tamil",
    titleFont: "font-serif-lux",
    frameStyle: "border-2 border-dashed border-[#d4af37]/60",
    bgGradient: "bg-gradient-to-br from-amber-950 via-rose-950 to-black text-[#f3e5ab] border-[#d4af37]/60",
    accentGold: "text-amber-400",
    monogramBg: "bg-amber-500/20 border-2 border-amber-400",
    thumbnailGradient: "from-amber-900 via-rose-900 to-black"
  },
  {
    id: "cover-3",
    name: "South Indian Mandap Lotus",
    category: "South Indian Heritage",
    titleFont: "font-serif-lux",
    frameStyle: "border-2 border-solid border-emerald-500/40",
    bgGradient: "bg-gradient-to-br from-emerald-950 via-purple-950 to-black text-emerald-100 border-[#d4af37]/60",
    accentGold: "text-emerald-300",
    monogramBg: "bg-emerald-500/20 border-2 border-[#d4af37]",
    thumbnailGradient: "from-emerald-950 via-purple-900 to-black"
  },
  {
    id: "cover-4",
    name: "Peacock Royal Crest",
    category: "Peacock Royal",
    titleFont: "font-serif-lux",
    frameStyle: "border-4 border-double border-teal-400/50",
    bgGradient: "bg-gradient-to-br from-teal-950 via-indigo-950 to-black text-teal-100 border-teal-400/60",
    accentGold: "text-teal-300",
    monogramBg: "bg-teal-500/20 border-2 border-teal-400",
    thumbnailGradient: "from-teal-950 via-indigo-900 to-black"
  },
  {
    id: "cover-5",
    name: "Luxury Velvet Black Gold",
    category: "Black & Gold",
    titleFont: "font-serif-lux",
    frameStyle: "border border-amber-400/60 shadow-2xl",
    bgGradient: "bg-gradient-to-br from-zinc-950 via-[#18181b] to-black text-[#f7e7b4] border-[#d4af37]/80",
    accentGold: "text-[#d4af37]",
    monogramBg: "bg-[#d4af37]/25 border-2 border-[#d4af37]",
    thumbnailGradient: "from-zinc-900 via-zinc-950 to-black"
  }
];

for (let i = 6; i <= 105; i++) {
  const catIndex = i % COVER_CATEGORIES.length;
  const cat = COVER_CATEGORIES[catIndex === 0 ? 1 : catIndex];
  const gradients = [
    "from-purple-950 via-amber-950 to-black",
    "from-rose-950 via-purple-950 to-black",
    "from-emerald-950 via-indigo-950 to-black",
    "from-amber-950 via-red-950 to-black",
    "from-indigo-950 via-purple-950 to-black",
    "from-teal-950 via-emerald-950 to-black",
    "from-zinc-950 via-purple-950 to-black",
    "from-pink-950 via-rose-950 to-black"
  ];
  COVER_THEMES.push({
    id: `cover-${i}`,
    name: `${cat} Cover Theme #${i}`,
    category: cat,
    titleFont: "font-serif-lux",
    frameStyle: "border-2 border-solid border-[#d4af37]/50",
    bgGradient: `bg-gradient-to-br ${gradients[i % gradients.length]} text-[#f7e7b4] border-[#d4af37]/50`,
    accentGold: "text-[#d4af37]",
    monogramBg: "bg-[#d4af37]/20 border-2 border-[#d4af37]",
    thumbnailGradient: gradients[i % gradients.length]
  });
}

// 3. LAST PAGE / ENDING THEMES (105 Themes)
export const LAST_PAGE_THEMES: LastPageTheme[] = [
  {
    id: "last-1",
    name: "Royal Blessings Mandap",
    category: "Royal Blessings",
    closingQuote: "Thank you for being a cherished part of our wedding journey. Your blessings, love, and support have made this celebration unforgettable.",
    bgGradient: "bg-gradient-to-br from-purple-950 via-amber-950 to-black text-[#f7e7b4] border-[#d4af37]/60",
    cardBg: "bg-purple-950/70 border-[#d4af37]/40 text-[#f7e7b4]",
    accentGold: "text-[#d4af37]",
    badgeStyle: "bg-[#d4af37]/20 border-[#d4af37]/40 text-[#f7e7b4]",
    thumbnailGradient: "from-purple-950 via-amber-900 to-black"
  },
  {
    id: "last-2",
    name: "Tamil Temple Heritage Gratitude",
    category: "Traditional Tamil",
    closingQuote: "May Almighty shower everlasting joy and prosperity upon our families. Thank you for gracing our auspicious wedding.",
    bgGradient: "bg-gradient-to-br from-amber-950 via-rose-950 to-black text-[#f3e5ab] border-[#d4af37]/50",
    cardBg: "bg-amber-950/60 border-[#d4af37]/35 text-[#f3e5ab]",
    accentGold: "text-amber-400",
    badgeStyle: "bg-amber-500/20 border-amber-400/40 text-amber-200",
    thumbnailGradient: "from-amber-900 via-rose-950 to-black"
  },
  {
    id: "last-3",
    name: "Floral Lotus Garden Thanks",
    category: "Floral Elegance",
    closingQuote: "Like lotus blossoms in golden waters, your warm presence and heartfelt blessings make our union truly divine.",
    bgGradient: "bg-gradient-to-br from-pink-950 via-purple-950 to-black text-pink-100 border-pink-500/40",
    cardBg: "bg-pink-950/50 border-pink-500/30 text-pink-100",
    accentGold: "text-pink-300",
    badgeStyle: "bg-pink-500/20 border-pink-500/40 text-pink-200",
    thumbnailGradient: "from-pink-950 via-purple-900 to-black"
  },
  {
    id: "last-4",
    name: "Luxury Gold Velvet Closing",
    category: "Luxury Gold",
    closingQuote: "Our hearts are full of gratitude for your generous gifts and divine blessings as we step into eternal togetherness.",
    bgGradient: "bg-gradient-to-br from-zinc-950 via-[#1d1604] to-black text-[#f7e7b4] border-[#d4af37]/70",
    cardBg: "bg-[#1d1503]/80 border-[#d4af37]/40 text-[#f7e7b4]",
    accentGold: "text-[#d4af37]",
    badgeStyle: "bg-[#d4af37]/25 border-[#d4af37]/50 text-white",
    thumbnailGradient: "from-zinc-900 via-amber-950 to-black"
  },
  {
    id: "last-5",
    name: "Classic Minimal Ivory Closing",
    category: "Modern Minimal",
    closingQuote: "With endless love and appreciation, Priya & Chandru thank you for being a part of our lifelong story.",
    bgGradient: "bg-gradient-to-br from-slate-950 via-[#18181c] to-black text-slate-100 border-slate-400/50",
    cardBg: "bg-slate-900/70 border-slate-400/30 text-slate-100",
    accentGold: "text-slate-200",
    badgeStyle: "bg-slate-700/30 border-slate-500/40 text-slate-100",
    thumbnailGradient: "from-slate-800 via-zinc-900 to-black"
  }
];

for (let i = 6; i <= 105; i++) {
  const catIndex = i % LAST_PAGE_CATEGORIES.length;
  const cat = LAST_PAGE_CATEGORIES[catIndex === 0 ? 1 : catIndex];
  const gradients = [
    "from-purple-950 via-amber-950 to-black",
    "from-rose-950 via-purple-950 to-black",
    "from-emerald-950 via-indigo-950 to-black",
    "from-amber-950 via-red-950 to-black",
    "from-indigo-950 via-purple-950 to-black",
    "from-teal-950 via-emerald-950 to-black",
    "from-zinc-950 via-purple-950 to-black",
    "from-pink-950 via-rose-950 to-black"
  ];
  LAST_PAGE_THEMES.push({
    id: `last-${i}`,
    name: `${cat} Closing Theme #${i}`,
    category: cat,
    closingQuote: "Thank you for being a cherished part of our wedding journey. Your blessings, love, and support have made this celebration unforgettable.",
    bgGradient: `bg-gradient-to-br ${gradients[i % gradients.length]} text-[#f7e7b4] border-[#d4af37]/50`,
    cardBg: "bg-purple-950/50 border-[#d4af37]/30 text-[#f7e7b4]",
    accentGold: "text-[#d4af37]",
    badgeStyle: "bg-[#d4af37]/20 border-[#d4af37]/40 text-[#f7e7b4]",
    thumbnailGradient: gradients[i % gradients.length]
  });
}
