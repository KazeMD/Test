"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageSquare } from "lucide-react";

const contactInfo = [
  { icon: Phone, label: "Phone", value: "(555) 000-0000", href: "tel:+15550000000" },
  { icon: Mail, label: "Email", value: "info@correysdetailing.com", href: "mailto:info@correysdetailing.com" },
  { icon: MapPin, label: "Shop Address", value: "123 Main St, City, State 12345", href: "https://maps.google.com" },
  { icon: Clock, label: "Hours", value: "Mon–Fri: 8am–6pm, Sat: 9am–4pm", href: null },
];

const inquiryTypes = [
  "General Inquiry",
  "Service Quote",
  "Fleet Account",
  "Complaint / Concern",
  "Media / Press",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", type: "General Inquiry",
    vehicle: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 500);
  };

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <div className="relative py-14 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#060c14] to-black" />
        <div className="container-luxury relative z-10">
          <h1 className="section-title text-white mb-3">
            Get In <span className="text-gradient-blue">Touch</span>
          </h1>
          <p className="text-white/50 max-w-xl mx-auto">
            Have a question? Ready to book? We'd love to hear from you. Our team responds within 24 hours.
          </p>
        </div>
      </div>

      <div className="container-luxury pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-4">
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="card-luxury flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-white text-sm hover:text-sky-400 transition-colors">{value}</a>
                  ) : (
                    <p className="text-white text-sm">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Map placeholder */}
            <div className="aspect-video rounded-2xl overflow-hidden glass flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-8 h-8 text-sky-400 mx-auto mb-2" />
                <p className="text-white/40 text-sm">123 Main St</p>
                <p className="text-white/40 text-sm">City, State 12345</p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-400 text-xs mt-2 block hover:text-sky-300"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="card-luxury h-full flex flex-col items-center justify-center py-20 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-emerald-400" />
                </div>
                <h2 className="text-white font-bold text-2xl mb-3">Message Sent!</h2>
                <p className="text-white/50 max-w-sm">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline mt-6"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="card-luxury">
                <h2 className="text-white font-bold text-xl mb-6 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-sky-400" />
                  Send Us a Message
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  {[
                    { key: "name", label: "Full Name *", type: "text", placeholder: "John Smith", required: true },
                    { key: "email", label: "Email Address *", type: "email", placeholder: "john@example.com", required: true },
                    { key: "phone", label: "Phone Number", type: "tel", placeholder: "(555) 000-0000", required: false },
                    { key: "vehicle", label: "Your Vehicle", type: "text", placeholder: "2022 BMW M4", required: false },
                  ].map((field) => (
                    <div key={field.key}>
                      <label className="text-white/60 text-sm mb-1.5 block">{field.label}</label>
                      <input
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={form[field.key as keyof typeof form]}
                        onChange={(e) => setForm((p) => ({ ...p, [field.key]: e.target.value }))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-sky-500/50 transition-colors"
                      />
                    </div>
                  ))}
                </div>

                <div className="mb-4">
                  <label className="text-white/60 text-sm mb-1.5 block">Inquiry Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-sky-500/50 transition-colors"
                  >
                    {inquiryTypes.map((t) => (
                      <option key={t} value={t} className="bg-[#1a1a1a]">{t}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <label className="text-white/60 text-sm mb-1.5 block">Message *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us how we can help..."
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-sky-500/50 transition-colors resize-none"
                  />
                </div>

                <button type="submit" className="btn-primary w-full justify-center py-4">
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
