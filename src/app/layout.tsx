import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./product.css";
import "./sections.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  // Only the sections that are off the page use it, so it isn't fetched up front
  preload: false,
});

export const metadata: Metadata = {
  title: "Flowacord — Connected Business Technology Platform | ALIGN. ACCELERATE. GROW.",
  description:
    "Don't replace everything. Connect everything. Flowacord brings people, processes, Tally, data, technology, and AI into unified alignment for growing Indian enterprises, with FlowBiz, FlowHRMS and custom web and mobile software.",
  keywords: [
    "Flowacord",
    "FlowBiz",
    "FlowHRMS",
    "Tally integration",
    "custom software development",
    "mobile app development",
    "business automation",
    "Indian enterprise technology",
    "connected business platform",
    "ALIGN ACCELERATE GROW",
  ],
  icons: {
    icon: { url: "/Artboard 2.svg", type: "image/svg+xml" },
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
