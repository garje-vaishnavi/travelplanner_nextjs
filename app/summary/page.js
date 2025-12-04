"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Wallet, Sun } from "lucide-react";

export default function SummaryPage() {
  const params = useSearchParams();

  const from = params.get("from");
  const to = params.get("to");
  const start = params.get("start");
  const end = params.get("end");
  const travelers = params.get("travelers");
  const budget = params.get("budget");

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-blue-50">

      {/* 🖼 TOP BANNER WITH YOUR TRAVEL IMAGES */}
      <div className="w-full h-64 relative overflow-hidden rounded-b-3xl shadow-md">
        <img
          src="/travel2.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          alt="travel-banner"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40"></div>

        <h1 className="absolute bottom-6 left-6 text-4xl font-extrabold text-white drop-shadow-lg">
          ✈️ Your Trip Snapshot
        </h1>
      </div>

      {/* MAIN CARD */}
      <div className="flex justify-center mt-10 px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-3xl border border-gray-100"
        >
          {/* Title */}
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            🗂 Trip Details Overview
          </h2>

          {/* Details */}
          <div className="space-y-6 text-gray-700 text-lg">

            <div className="flex items-center gap-3">
              <MapPin className="text-blue-600" />
              <p><strong>From:</strong> {from}</p>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="text-purple-600" />
              <p><strong>To:</strong> {to}</p>
            </div>

            <div className="flex items-center gap-3">
              <Calendar className="text-green-600" />
              <p><strong>Dates:</strong> {start} → {end}</p>
            </div>

            <div className="flex items-center gap-3">
              <Users className="text-orange-600" />
              <p><strong>Travelers:</strong> {travelers}</p>
            </div>

            <div className="flex items-center gap-3">
              <Wallet className="text-yellow-600" />
              <p><strong>Budget:</strong> ₹{budget}</p>
            </div>

            <div className="flex items-center gap-3">
              <Sun className="text-yellow-500" />
              <p><strong>Weather:</strong> Perfect sunny travel weather ☀️</p>
            </div>
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => (window.location.href = "/ai-guide"
)}
            className="mt-10 w-full py-4 bg-blue-600 text-white text-lg font-semibold rounded-xl shadow-lg hover:bg-blue-700 transition"
          >
            Continue to AI Trip Plan →
          </motion.button>

        </motion.div>
      </div>
    </div>
  );
}
