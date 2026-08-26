const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "public", "images", "themes");
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const themes = [
  { name: "royal-gold", from: "#2d1b00", to: "#8a6600", accent: "#d4af37" },
  { name: "traditional-tamil", from: "#4a0404", to: "#1f0000", accent: "#ff3e3e" },
  { name: "floral-bloom", from: "#4d002b", to: "#1a000f", accent: "#ec4899" },
  { name: "luxury-velvet", from: "#2c004d", to: "#0f001a", accent: "#a855f7" },
  { name: "classic-pearl", from: "#1e293b", to: "#0f172a", accent: "#e2e8f0" },
  { name: "modern-neon", from: "#0f172a", to: "#020617", accent: "#3b82f6" },
  { name: "minimalist-ivory", from: "#1c1917", to: "#0c0a09", accent: "#f5f5f7" }
];

themes.forEach((t) => {
  const svg = `
<svg width="600" height="400" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="grad-${t.name}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${t.from};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${t.to};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#grad-${t.name})" />
  <circle cx="300" cy="200" r="120" fill="none" stroke="${t.accent}" stroke-width="2" stroke-opacity="0.3" />
  <circle cx="300" cy="200" r="80" fill="none" stroke="${t.accent}" stroke-width="1" stroke-opacity="0.2" />
  <path d="M 300 130 C 270 180, 330 180, 300 230" fill="none" stroke="${t.accent}" stroke-width="3" stroke-opacity="0.8" />
  <text x="50%" y="85%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui, sans-serif" font-size="16" font-weight="bold" fill="${t.accent}" opacity="0.6" letter-spacing="4">
    SMART MOYI
  </text>
  <text x="50%" y="92%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" fill="#ffffff" opacity="0.4" letter-spacing="2">
    ${t.name.toUpperCase().replace("-", " ")} THEME
  </text>
</svg>
  `.trim();

  // Write SVG file
  fs.writeFileSync(path.join(dir, `${t.name}.svg`), svg);
  
  // Also write duplicate as .webp just in case fallback is requested as webp
  fs.writeFileSync(path.join(dir, `${t.name}.webp`), svg);
  
  console.log(`Generated placeholders for ${t.name}`);
});
console.log("All placeholders generated successfully.");
