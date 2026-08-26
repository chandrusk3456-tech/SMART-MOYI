import type { Metadata } from "next";
import "./globals.css";
import FloatingContactButton from "@/components/FloatingContactButton";

export const metadata: Metadata = {
  title: "SMART MOYI - AI Wedding Platform",
  description: "Digital wedding gift log manager with voice transcriptions, bilingual receipt slips, and live display scrollers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased min-h-screen bg-[#07030e] text-purple-100">
        {children}
        <FloatingContactButton />
      </body>
    </html>
  );
}
