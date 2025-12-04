"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Wallet } from "lucide-react";

export default function Planner() {
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelers, setTravelers] = useState(1);
  const [budget, setBudget] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();

    const query = new URLSearchParams({
      from: fromCity,
      to: toCity,
      start: startDate,
      end: endDate,
      travelers,
      budget,
    }).toString();

    window.location.href = `/summary?${query}`;
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">

      {/* 🌄 HERO BACKGROUND WITH IMAGE */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/travel1.jpg"
          className="w-full h-full object-cover opacity-40"
          alt="hero"
        />
      </div>

      {/* CONTENT */}
      <div className="relative p-6 flex flex-col items-center pt-24">

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-white drop-shadow-lg mb-8"
        >
          Your Journey Begins with <span className="text-yellow-300">PARADISE 🌴✨</span>
        </motion.h1>

        {/* PLANNER CARD */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-xl max-w-4xl w-full border border-white"
        >
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
            Plan Your Perfect Trip ✈️
          </h2>

          {/* FORM */}
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* FROM */}
            <div>
              <label className="text-gray-600 font-medium">From</label>
              <div className="flex items-center gap-3 bg-gray-50 p-4 mt-2 rounded-xl border text-gray-700">
                <MapPin className="text-blue-600" />
                <input
                  type="text"
                  placeholder="City name"
                  className="w-full bg-transparent outline-none"
                  onChange={(e) => setFromCity(e.target.value)}
                />
              </div>
            </div>

            {/* TO */}
            <div>
              <label className="text-gray-600 font-medium">To</label>
              <div className="flex items-center gap-3 bg-gray-50 p-4 mt-2 rounded-xl border text-gray-700">
                <MapPin className="text-purple-600" />
                <input
                  type="text"
                  placeholder="Destination"
                  className="w-full bg-transparent outline-none"
                  onChange={(e) => setToCity(e.target.value)}
                />
              </div>
            </div>

            {/* DATE START */}
            <div>
              <label className="text-gray-600 font-medium">Departure</label>
              <div className="flex items-center gap-3 bg-gray-50 p-4 mt-2 rounded-xl border text-gray-700">
                <Calendar className="text-green-500" />
                <input
                  type="date"
                  className="w-full bg-transparent outline-none"
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
            </div>

            {/* DATE END */}
            <div>
              <label className="text-gray-600 font-medium">Return</label>
              <div className="flex items-center gap-3 bg-gray-50 p-4 mt-2 rounded-xl border text-gray-700">
                <Calendar className="text-orange-500" />
                <input
                  type="date"
                  className="w-full bg-transparent outline-none"
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            {/* TRAVELERS */}
            <div>
              <label className="text-gray-600 font-medium">Travelers</label>
              <div className="flex items-center gap-3 bg-gray-50 p-4 mt-2 rounded-xl border text-gray-700">
                <Users className="text-indigo-500" />
                <input
                  type="number"
                  min="1"
                  className="w-full bg-transparent outline-none"
                  onChange={(e) => setTravelers(e.target.value)}
                />
              </div>
            </div>

            {/* BUDGET */}
            <div>
              <label className="text-gray-600 font-medium">Budget (₹)</label>
              <div className="flex items-center gap-3 bg-gray-50 p-4 mt-2 rounded-xl border text-gray-700">
                <Wallet className="text-yellow-500" />
                <input
                  type="number"
                  className="w-full bg-transparent outline-none"
                  onChange={(e) => setBudget(e.target.value)}
                />
              </div>
            </div>
          </form>

          {/* SEARCH BUTTON */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg mt-6 shadow-lg hover:bg-blue-700"
            onClick={handleSearch}
          >
            Show Trip Summary →
          </motion.button>
        </motion.div>

      </div>
    </div>
  );
}
