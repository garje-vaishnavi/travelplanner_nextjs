"use client";

import { useState , useEffect, useRef} from "react";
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
  const chatEndRef = useRef(null);  // ⬅ 1) create reference

  const scrollToBottom = () => {    // ⬅ 2) scroll function
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {                 // ⬅ 3) scroll when messages change
    scrollToBottom();
  }, [messages]);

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

      const aiMessage = {
        sender: "ai",
        text: res.data.reply,
      };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Sorry, AI failed right now 😔. Try again." }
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
      <div className="flex-1 p-6 space-y-4 overflow-y-auto">
        {messages.map((msg, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-xl px-4 py-3 rounded-2xl shadow-sm whitespace-pre-line ${
              msg.sender === "ai"
                ? "bg-blue-100 text-gray-800"
                : "bg-blue-600 text-white ml-auto"
            }`}
          >
            {msg.text}
          </motion.div>
        ))}

        {loading && (
          <p className="text-gray-500 italic">AI is thinking…</p>
        )}
      </div>

      {/* Input */}
      <div className="flex items-center gap-3 p-4 bg-white border-t shadow-md sticky bottom-0 z-50 text-gray-700">
        <input
  type="text"
  placeholder="Ask something... (e.g., plan my 1-day Pune trip)"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  }}
  className="flex-1 border rounded-xl px-4 py-3 outline-none"
/>


        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white p-3 rounded-xl shadow hover:bg-blue-700 transition"
        >
          <SendHorizontal size={22} />
        </button>
      </div>
      <div ref={chatEndRef}></div>


    </div>
    
  );
}
