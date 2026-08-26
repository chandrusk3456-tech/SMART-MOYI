const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'images', 'software');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

const templates = {
  "customer-website": { text: "Customer Website", color1: "#2B124C", color2: "#19082D" },
  "admin-dashboard": { text: "Admin Dashboard", color1: "#1e1140", color2: "#07030e" },
  "ai-voice": { text: "AI Voice Entry", color1: "#3b1373", color2: "#1e0b3b" },
  "manual-entry": { text: "Manual Guest Entry", color1: "#251240", color2: "#0f061d" },
  "qr-payment": { text: "QR UPI Payment", color1: "#1d0e3a", color2: "#06030f" },
  "live-display": { text: "Live LED Display", color1: "#3c0b5e", color2: "#110321" },
  "receipt-management": { text: "Receipt Management", color1: "#200938", color2: "#090112" },
  "whatsapp-receipt": { text: "WhatsApp Dispatch", color1: "#0b2b1a", color2: "#03120b" },
  "sms-notification": { text: "SMS Notification", color1: "#142540", color2: "#070f1c" },
  "memory-book": { text: "Digital Memory Book", color1: "#36162a", color2: "#1c0b15" },
  "theme-customization": { text: "Theme Customization", color1: "#291a38", color2: "#110b17" },
  "reports-analytics": { text: "Reports & Analytics", color1: "#1d143c", color2: "#090617" },
  "user-management": { text: "User Management", color1: "#1f2b4c", color2: "#0c1221" },
  "package-management": { text: "Package Management", color1: "#302613", color2: "#140f07" }
};

Object.entries(templates).forEach(([name, info]) => {
  const content = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" width="100%" height="100%">
    <defs>
      <linearGradient id="g_${name}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${info.color1}" />
        <stop offset="100%" stop-color="${info.color2}" />
      </linearGradient>
      <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#d4af37" />
        <stop offset="100%" stop-color="#f7e7b4" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g_${name})" />
    <circle cx="800" cy="450" r="300" fill="#d4af37" opacity="0.03" filter="blur(60px)" />
    
    <!-- Decorative Grid lines -->
    <path d="M 0,150 L 1600,150 M 0,300 L 1600,300 M 0,450 L 1600,450 M 0,600 L 1600,600 M 0,750 L 1600,750" stroke="#ffffff" stroke-opacity="0.02" stroke-width="1" />
    <path d="M 200,0 L 200,900 M 400,0 L 400,900 M 600,0 L 600,900 M 800,0 L 800,900 M 1000,0 L 1000,900 M 1200,0 L 1200,900 M 1400,0 L 1400,900" stroke="#ffffff" stroke-opacity="0.02" stroke-width="1" />

    <!-- Gold Accent Frame -->
    <rect x="50" y="50" width="1500" height="800" rx="20" fill="none" stroke="url(#gold)" stroke-width="2" stroke-opacity="0.25" />
    
    <!-- Central text logo -->
    <g transform="translate(800, 420)">
      <text font-family="'Outfit', 'Inter', sans-serif" font-size="70" font-weight="900" text-anchor="middle" fill="url(#gold)" letter-spacing="4">${info.text.toUpperCase()}</text>
      <text font-family="'Outfit', 'Inter', sans-serif" font-size="28" font-weight="300" text-anchor="middle" fill="#ffffff" fill-opacity="0.5" y="60">SMART MOYI PLATFORM COMPONENT</text>
    </g>

    <!-- Bottom metadata bar -->
    <g transform="translate(100, 780)">
      <circle cx="0" cy="0" r="6" fill="#10B981" />
      <text font-family="monospace" font-size="18" fill="#10B981" x="18" y="6">SYSTEM STATUS: OPERATIONAL</text>
      <text font-family="monospace" font-size="18" fill="#ffffff" fill-opacity="0.3" x="1400" y="6" text-anchor="end">v1.2.0-PROD</text>
    </g>
  </svg>`;

  fs.writeFileSync(path.join(dir, `${name}.svg`), content);
});

console.log('14 Software interface fallback SVG assets written successfully.');
