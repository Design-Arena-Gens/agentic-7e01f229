import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  weight: ["400", "500", "700"],
  subsets: ["arabic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-7e01f229.vercel.app"),
  title: "DP2030 Traveler's Guide | FIFA World Cup 2026",
  description:
    "Bilingual (Arabic & English) DP2030 digital travel planner for the FIFA World Cup 2026 across the United States, Mexico, and Canada.",
  keywords: [
    "DP2030",
    "World Cup 2026",
    "Traveler Guide",
    "United States",
    "Mexico",
    "Canada",
    "Arabic",
    "English",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoArabic.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
