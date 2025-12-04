"use client";

import { useState, useRef, useEffect } from "react";
import { SendHorizontal } from "lucide-react";
import { API } from "@/services/api";
import { motion } from "framer-motion";

export default function AIGuide() {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hi 👋! I’m your AI Travel Guide. Tell me where you are and what kind of places you want to explore today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // AUTO SCROLL REFS — scroll container + end marker
  const scrollContainerRef = useRef(null);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom when messages update
  useEffect(() => {
    // Prefer scrolling the container directly for reliability
    const scrollToBottom = () => {
      const container = scrollContainerRef.current;
      if (container) {
        try {
          container.scrollTo({ top: container.scrollHeight, behavior: "smooth" });
          return;
        } catch (e) {
          // fallback
        }
      }

      // fallback to anchor ref
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // small delay to allow motion animations to render
    const t = setTimeout(scrollToBottom, 60);
    return () => clearTimeout(t);
  }, [messages]);

  // Format AI Response
  const formatAIResponse = (text) => {
    if (!text) return "";

    text = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/^• (.*)$/gm, "🔹 $1");
    text = text.replace(/^### (.*)$/gm, "<h3 class='text-lg font-bold'>$1</h3>");

    // Handle image placeholders — use <picture> with AVIF/WebP/JPEG fallbacks for best support
    text = text.replace(/image:([a-zA-Z0-9_-]+)/g, (match, place) => {
      const base = `/places/${place}`;
      return `
        <div class="mt-3">
          <picture class="rounded-xl overflow-hidden shadow-md block w-full max-w-md">
            <source srcset="${base}.avif" type="image/avif" />
            <source srcset="${base}.webp" type="image/webp" />
            <img src="${base}.jpg" alt="${place}" loading="lazy" class="w-full h-auto object-cover" />
          </picture>
        </div>
      `;
    });

    return text;
  };

  // Send message to backend
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    setInput("");
    setLoading(true);

    try {
      const res = await API.post("/ai/chat", {
        message: userMessage.text,
      });

      const formatted = formatAIResponse(res.data.reply);

      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: formatted },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Sorry 😔 AI failed. Try again." },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-white to-blue-50">

      {/* Header */}
      <div className="bg-white shadow-md p-5 flex items-center gap-3 sticky top-0 z-50">
        <span className="text-2xl">🤖</span>
        <h1 className="text-xl font-bold text-gray-700">AI Travel Guide</h1>
      </div>

      {/* Chat Window */}
      <div ref={scrollContainerRef} className="flex-1 p-6 overflow-y-auto space-y-4" id="chatScrollArea">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-xl px-4 py-3 rounded-2xl shadow-sm ${
              msg.sender === "ai"
                ? "bg-blue-100 text-gray-800"
                : "bg-blue-600 text-white ml-auto"
            }`}
          >
            <div dangerouslySetInnerHTML={{ __html: msg.text }} />
          </motion.div>
        ))}

        {/* SCROLL TARGET REF — Must be INSIDE scroll container */}
        <div ref={chatEndRef}></div>

        {loading && <p className="text-gray-500 italic">AI is thinking…</p>}
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 p-4 bg-white border-t shadow-md sticky bottom-0 z-50 text-black">
        <input
          type="text"
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 border rounded-xl px-4 py-3 outline-none"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white p-3 rounded-xl shadow hover:bg-blue-700 transition"
        >
          <SendHorizontal size={22}  />
        </button>
      </div>
    </div>
    
  );
}
