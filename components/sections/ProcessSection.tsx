"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, Car, Sparkles, CheckCircle } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Calendar,
    title: "Book Online",
    description:
      "Select your service, vehicle type, and preferred date. Confirm with a small deposit and receive instant confirmation.",
    color: "text-sky-400",
    glow: "shadow-sky-500/20",
  },
  {
    number: "02",
    icon: Car,
    title: "We Come To You",
    description:
      "Our certified technicians arrive at your location — home, office, or our shop — fully equipped with professional tools.",
    color: "text-emerald-400",
    glow: "shadow-emerald-500/20",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Premium Detailing",
    description:
      "We meticulously detail your vehicle using professional-grade products and techniques for a flawless result.",
    color: "text-purple-400",
    glow: "shadow-purple-500/20",
  },
  {
    number: "04",
    icon: CheckCircle,
    title: "Guaranteed Results",
    description:
      "Inspect your vehicle with our technician, approve the results, and receive before/after photos in your customer portal.",
    color: "text-yellow-400",
    glow: "shadow-yellow-500/20",
  },
];

export function ProcessSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 bg-[#080c10] overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            How It Works
          </span>
          <h2 className="section-title text-white">
            Simple Process,
            <br />
            <span className="text-gradient-blue">Exceptional Results</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/20 to-transparent hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group text-center"
              >
                {/* Number */}
                <div className="relative mb-6 flex justify-center">
                  <div className={`w-16 h-16 rounded-2xl glass flex items-center justify-center shadow-lg ${step.glow} group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className={`w-7 h-7 ${step.color}`} />
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-black border border-white/10 flex items-center justify-center">
                    <span className="text-white/40 text-xs font-bold">{step.number}</span>
                  </div>
                </div>

                <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
