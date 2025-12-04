"use client";

import { User, LogOut, Home, Map } from "lucide-react";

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
        <a href="/trips" className="flex items-center gap-2 hover:text-blue-600 transition">
          <Map size={20} /> Trips
        </a>
        <a href="/profile" className="flex items-center gap-2 hover:text-blue-600 transition">
          <User size={20} /> Profile
        </a>
        <a href="/logout" className="flex items-center gap-2 hover:text-red-600 transition">
          <LogOut size={20} /> Logout
        </a>
      </div>
    </nav>
  );
}
