"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Crown, Zap, Star, ArrowRight, Shield, Calendar, Percent, Gift } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    id: "bronze",
    name: "Bronze",
    icon: Star,
    price: { monthly: 79, annual: 69 },
    tagline: "Essential maintenance",
    color: "text-amber-400",
    glow: "rgba(245,158,11,0.08)",
    borderColor: "border-amber-500/20",
    gradient: "from-amber-500/5 to-transparent",
    features: [
      { label: "Monthly Exterior Wash", included: true },
      { label: "Tire Dressing", included: true },
      { label: "Glass Cleaning", included: true },
      { label: "Interior Vacuum", included: true },
      { label: "Priority Scheduling", included: true },
      { label: "10% off additional services", included: true },
      { label: "Monthly Full Detail", included: false },
      { label: "Paint Protection", included: false },
      { label: "Free Pickup & Delivery", included: false },
    ],
    popular: false,
    cta: "Start Bronze",
  },
  {
    id: "silver",
    name: "Silver",
    icon: Zap,
    price: { monthly: 149, annual: 129 },
    tagline: "Premium maintenance",
    color: "text-slate-300",
    glow: "rgba(148,163,184,0.08)",
    borderColor: "border-slate-400/30",
    gradient: "from-slate-500/5 to-transparent",
    features: [
      { label: "Monthly Full Detail", included: true },
      { label: "Exterior + Interior", included: true },
      { label: "Paint Protection Application", included: true },
      { label: "Leather Conditioning", included: true },
      { label: "Priority Scheduling", included: true },
      { label: "15% off additional services", included: true },
      { label: "Free Headlight Check", included: true },
      { label: "Free Pickup & Delivery", included: false },
      { label: "Dedicated Technician", included: false },
    ],
    popular: true,
    cta: "Start Silver",
  },
  {
    id: "gold",
    name: "Gold",
    icon: Crown,
    price: { monthly: 249, annual: 219 },
    tagline: "Ultimate vehicle care",
    color: "text-yellow-400",
    glow: "rgba(234,179,8,0.08)",
    borderColor: "border-yellow-500/30",
    gradient: "from-yellow-500/5 to-transparent",
    features: [
      { label: "Monthly Premium Detail", included: true },
      { label: "Quarterly Paint Correction", included: true },
      { label: "Ceramic Boost Coating", included: true },
      { label: "Bi-Annual Engine Bay", included: true },
      { label: "VIP Priority Scheduling", included: true },
      { label: "20% off all services", included: true },
      { label: "Dedicated Technician", included: true },
      { label: "Free Pickup & Delivery", included: true },
      { label: "Exclusive Member Events", included: true },
    ],
    popular: false,
    cta: "Start Gold",
  },
];

const benefits = [
  { icon: Calendar, title: "Priority Scheduling", desc: "Skip the queue. Members always get first pick of available slots." },
  { icon: Percent, title: "Member Discounts", desc: "Save 10–20% on all services and add-ons throughout the year." },
  { icon: Shield, title: "Vehicle Protection", desc: "Regular care prevents costly paint damage, interior wear, and rust." },
  { icon: Gift, title: "Exclusive Promotions", desc: "Access member-only deals, seasonal specials, and referral bonuses." },
];

export default function MembershipPage() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <div className="relative py-16 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#060c14] to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.1)_0%,transparent_50%)]" />
        <div className="container-luxury relative z-10">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-4 block"
          >
            Membership Plans
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-title text-white mb-4"
          >
            Keep Your Vehicle
            <br />
            <span className="text-gradient-blue">Always Perfect</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/50 max-w-xl mx-auto mb-8"
          >
            Join our membership program for exclusive benefits, priority scheduling, and significant savings on premium detailing services.
          </motion.p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 glass rounded-xl p-1.5">
            {(["monthly", "annual"] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                  billing === b ? "bg-sky-500 text-white" : "text-white/50 hover:text-white"
                }`}
              >
                {b}
                {b === "annual" && (
                  <span className="ml-2 text-xs bg-emerald-500/20 text-emerald-400 px-1.5 py-0.5 rounded-full">
                    Save 15%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="container-luxury pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative ${plan.popular ? "md:-mt-4" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white text-xs font-bold px-6 py-1.5 rounded-full shadow-lg z-10">
                  MOST POPULAR
                </div>
              )}
              <div
                className={`card-luxury h-full border ${plan.borderColor} ${plan.popular ? "ring-1 ring-sky-500/30" : ""} bg-gradient-to-b ${plan.gradient}`}
                style={{ background: `radial-gradient(ellipse at top, ${plan.glow} 0%, transparent 60%)` }}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-12 h-12 rounded-xl glass flex items-center justify-center ${plan.color}`}>
                    <plan.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className={`font-bold text-xl ${plan.color}`}>{plan.name}</p>
                    <p className="text-white/40 text-xs">{plan.tagline}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-white/40 text-lg">$</span>
                    <span className="text-white text-6xl font-black">{plan.price[billing]}</span>
                    <span className="text-white/40">/mo</span>
                  </div>
                  {billing === "annual" && (
                    <p className="text-emerald-400 text-xs mt-1">
                      Billed annually · Save ${(plan.price.monthly - plan.price.annual) * 12}/year
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature.label} className={`flex items-start gap-2.5 text-sm ${feature.included ? "text-white/80" : "text-white/25"}`}>
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${feature.included ? plan.color : "text-white/20"}`} />
                      {feature.label}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/booking?membership=${plan.id}`}
                  className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                    plan.popular ? "btn-primary" : "btn-outline"
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-white font-bold text-2xl text-center mb-8">Why Become a Member?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((b) => (
              <div key={b.title} className="card-luxury flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center shrink-0">
                  <b.icon className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">{b.title}</p>
                  <p className="text-white/50 text-sm">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-white/30 text-sm mt-8">
            Cancel anytime. No contracts. Month-to-month billing available. All plans include our 100% satisfaction guarantee.
          </p>
        </div>
      </div>
    </div>
  );
}
