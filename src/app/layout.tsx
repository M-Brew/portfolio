import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Self-hosted fonts from the verdant design system.
const dmSans = localFont({
  src: "../fonts/dm-sans.woff2",
  weight: "100 1000",
  variable: "--font-dm-sans",
});
const lora = localFont({
  src: "../fonts/lora.woff2",
  weight: "400 700",
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: "Michael Brew — AI Engineer",
  description:
    "Michael Brew is an AI Engineer and Senior Software Engineer building LLM, RAG and production backend systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${lora.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
