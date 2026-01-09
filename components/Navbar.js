"use client";

import { User, LogOut, Home, Map } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      
      {/* Logo */}
      <h1 className="text-2xl font-extrabold text-blue-600 tracking-wide">
        PARADISE 🌴✨
      </h1>

      {/* Menu */}
      <div className="flex gap-8 text-gray-700 font-medium">
        <a href="/ai-guide" className="flex items-center gap-2 hover:text-blue-600 transition">
  🤖 AI Guide 
</a>

        <a href="/planner" className="flex items-center gap-2 hover:text-blue-600 transition">
          <Home size={20} /> Home
        </a>
        <Link href="/trips" className="flex items-center gap-2 hover:text-blue-600 transition">
          <Map size={20} /> Trips
        </Link>
        <Link href="/profile" className="flex items-center gap-2 hover:text-blue-600 transition">
          <User size={20} /> Profile
        </Link>
      </div>
    </nav>
  );
}
