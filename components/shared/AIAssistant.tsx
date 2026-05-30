"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, Sparkles, ChevronRight } from "lucide-react";

const quickReplies = [
  "What services do you offer?",
  "How much does ceramic coating cost?",
  "Do you offer mobile detailing?",
  "How long does a full detail take?",
];

const botResponses: Record<string, string> = {
  default:
    "I'm Correy's AI assistant! I can help you learn about our services, pricing, and book appointments. What can I help you with today?",
  services:
    "We offer a full range of premium detailing services including: Full Detail (from $299), Interior Detail (from $199), Paint Correction (from $499), Ceramic Coating (from $899), Engine Bay Cleaning ($99+), Headlight Restoration ($79+), and specialty services for RVs, boats, and fleets.",
  ceramic:
    "Our Ceramic Coating service starts at $899 for sedans and provides 5-10 years of paint protection. It includes a full decontamination wash, clay bar treatment, 1-stage paint correction, and professional-grade ceramic application. We offer a warranty with every coating. Would you like to book a consultation?",
  mobile:
    "Yes! We offer mobile detailing services where our fully-equipped team comes to your home, office, or any location. We bring everything needed for a professional detail. Same pricing as our shop. Ready to book?",
  time:
    "Service times vary: Basic Wash (45-60 min), Interior Detail (3-4 hrs), Full Detail (5-7 hrs), Paint Correction (6-12 hrs), Ceramic Coating (8-16 hrs). We'll give you an exact estimate when you book.",
  book:
    "You can book online at our booking page in just a few minutes! Select your service, vehicle type, add-ons, preferred date and time, and secure your spot with a 25% deposit. Would you like me to direct you there?",
  price:
    "Our pricing varies by service and vehicle size. Here's a quick overview: Exterior Wash from $59, Interior Detail from $199, Full Detail from $299, Paint Correction from $499, Ceramic Coating from $899. Pricing increases for larger vehicles (SUVs, trucks, RVs). Select your vehicle on our services page for exact pricing.",
};

function getResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("service") || lower.includes("offer")) return botResponses.services;
  if (lower.includes("ceramic") || lower.includes("coating")) return botResponses.ceramic;
  if (lower.includes("mobile") || lower.includes("come to")) return botResponses.mobile;
  if (lower.includes("long") || lower.includes("time") || lower.includes("hour") || lower.includes("duration"))
    return botResponses.time;
  if (lower.includes("book") || lower.includes("appoint") || lower.includes("schedul"))
    return botResponses.book;
  if (lower.includes("price") || lower.includes("cost") || lower.includes("how much") || lower.includes("$"))
    return botResponses.price;
  return "Great question! For more details, feel free to explore our services page or give us a call at (555) 000-0000. I can also help you book an appointment if you're ready!";
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: botResponses.default,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text?: string) => {
    const content = text ?? input.trim();
    if (!content) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const response = getResponse(content);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: response,
          timestamp: new Date(),
        },
      ]);
    }, 1000 + Math.random() * 500);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring" }}
        onClick={() => setOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-sky-500 text-white shadow-lg shadow-sky-500/40 flex items-center justify-center hover:bg-sky-400 transition-colors ${open ? "hidden" : ""}`}
        aria-label="Open AI Assistant"
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <MessageCircle className="w-6 h-6" />
        </motion.div>
        <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-black flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        </div>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-h-[520px] glass rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-sky-500/10 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-sky-500 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Correy's Assistant</p>
                  <p className="text-emerald-400 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="w-8 h-8 rounded-lg glass flex items-center justify-center text-white/60 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center mr-2 shrink-0 mt-0.5">
                      <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] rounded-2xl px-3 py-2.5 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-sky-500 text-white rounded-tr-sm"
                        : "glass text-white/80 rounded-tl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  </div>
                  <div className="glass rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full bg-sky-400"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 0.6, delay: i * 0.1, repeat: Infinity }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <div className="flex flex-wrap gap-1.5">
                  {quickReplies.map((reply) => (
                    <button
                      key={reply}
                      onClick={() => sendMessage(reply)}
                      className="text-xs glass-blue text-sky-300 px-3 py-1.5 rounded-full hover:bg-sky-500/20 transition-colors flex items-center gap-1"
                    >
                      <ChevronRight className="w-3 h-3" />
                      {reply}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-white/10">
              <div className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-sky-500/50 transition-colors"
                />
                <button
                  onClick={() => sendMessage()}
                  className="w-10 h-10 rounded-xl bg-sky-500 hover:bg-sky-400 flex items-center justify-center text-white transition-colors shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
