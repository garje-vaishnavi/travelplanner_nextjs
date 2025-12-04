import "./globals.css";
import Navbar from "@/components/Navbar";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paradise - Travel Planner",
  description: "Your AI-powered travel assistant",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} >
        {/* ⭐ NAVBAR ADDED HERE */}
        <Navbar />

        {/* ⭐ ALL PAGES BELOW NAVBAR */}
        <div className="pt-4 ">
          {children}
        </div>
      </body>
    </html>
  );
}
