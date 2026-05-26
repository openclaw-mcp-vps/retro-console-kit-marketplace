import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RetroKit Market — Homebrew Console Parts & Kits",
  description: "Marketplace for makers selling PCBs, cases, and complete kits for building retro gaming consoles from scratch."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="eea24b42-4a60-4877-aa54-f033a1655606"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-mono">
        {children}
      </body>
    </html>
  );
}
