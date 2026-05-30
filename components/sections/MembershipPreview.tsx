"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Zap, Crown, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Bronze",
    icon: Star,
    price: 79,
    period: "month",
    tagline: "Keep it clean",
    color: "text-amber-400",
    glow: "rgba(245,158,11,0.1)",
    borderColor: "border-amber-500/20",
    features: [
      "Monthly Exterior Wash",
      "Tire Dressing",
      "Glass Cleaning",
      "Interior Vacuum",
      "Priority Scheduling",
      "10% off additional services",
    ],
    popular: false,
  },
  {
    name: "Silver",
    icon: Zap,
    price: 149,
    period: "month",
    tagline: "Maintain perfection",
    color: "text-slate-300",
    glow: "rgba(148,163,184,0.1)",
    borderColor: "border-slate-400/30",
    features: [
      "Monthly Full Detail",
      "Exterior + Interior",
      "Paint Protection Application",
      "Leather Conditioning",
      "Priority Scheduling",
      "15% off additional services",
      "Free Headlight Check",
    ],
    popular: true,
  },
  {
    name: "Gold",
    icon: Crown,
    price: 249,
    period: "month",
    tagline: "Ultimate care",
    color: "text-yellow-400",
    glow: "rgba(234,179,8,0.1)",
    borderColor: "border-yellow-500/30",
    features: [
      "Monthly Premium Detail",
      "Paint Correction (quarterly)",
      "Ceramic Boost Coating",
      "Engine Bay Clean (bi-annual)",
      "VIP Priority Scheduling",
      "20% off all services",
      "Dedicated Technician",
      "Free Pickup & Delivery",
    ],
    popular: false,
  },
];

export function MembershipPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.04)_0%,transparent_70%)]" />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            Membership Plans
          </span>
          <h2 className="section-title text-white mb-4">
            Keep Your Vehicle
            <br />
            <span className="text-gradient-blue">Always Perfect</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Join our membership program for exclusive benefits, priority scheduling, and significant savings.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative group ${plan.popular ? "md:-mt-4 md:mb-4" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 bg-gradient-to-r from-sky-500 to-sky-400 text-white text-xs font-bold px-6 py-1.5 rounded-full shadow-lg shadow-sky-500/30">
                  MOST POPULAR
                </div>
              )}

              <div
                className={`card-luxury h-full border ${plan.borderColor} ${plan.popular ? "ring-1 ring-sky-500/30" : ""}`}
                style={{
                  background: `radial-gradient(ellipse at top, ${plan.glow} 0%, transparent 60%)`,
                }}
              >
                {/* Icon & name */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl glass flex items-center justify-center ${plan.color}`}>
                    <plan.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className={`font-bold text-lg ${plan.color}`}>{plan.name}</p>
                    <p className="text-white/40 text-xs">{plan.tagline}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-white/40 text-sm">$</span>
                    <span className="text-white text-5xl font-black">{plan.price}</span>
                    <span className="text-white/40 text-sm">/{plan.period}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-white/70">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.color}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={`/membership?plan=${plan.name.toLowerCase()}`}
                  className={`w-full justify-center flex items-center gap-2 py-3 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    plan.popular
                      ? "btn-primary"
                      : "btn-outline"
                  }`}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-white/30 text-sm mt-8"
        >
          Cancel anytime. No contracts. All plans include satisfaction guarantee.
        </motion.p>
      </div>
    </section>
  );
}
