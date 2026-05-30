"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Car, Star, Trophy, Calendar } from "lucide-react";

const stats = [
  {
    icon: Car,
    value: 5000,
    suffix: "+",
    label: "Vehicles Detailed",
    color: "text-sky-400",
  },
  {
    icon: Users,
    value: 2500,
    suffix: "+",
    label: "Happy Customers",
    color: "text-emerald-400",
  },
  {
    icon: Star,
    value: 4.9,
    suffix: "/5",
    label: "Average Rating",
    color: "text-yellow-400",
    isDecimal: true,
  },
  {
    icon: Trophy,
    value: 8,
    suffix: "+",
    label: "Years Experience",
    color: "text-purple-400",
  },
  {
    icon: Calendar,
    value: 98,
    suffix: "%",
    label: "Customer Satisfaction",
    color: "text-rose-400",
  },
];

function AnimatedCounter({
  value,
  suffix,
  isDecimal,
}: {
  value: number;
  suffix: string;
  isDecimal?: boolean;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let current = 0;
    const increment = value / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value, isDecimal]);

  return (
    <span ref={ref} className="stat-number text-white">
      {isDecimal ? count.toFixed(1) : count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-[#080c10]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(14,165,233,0.05)_0%,transparent_70%)]" />

      {/* Animated border lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-500/30 to-transparent" />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            By The Numbers
          </span>
          <h2 className="section-title text-white">
            Results That Speak
            <br />
            <span className="text-gradient-blue">For Themselves</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="card-luxury text-center h-full flex flex-col items-center justify-center py-8">
                {/* Glow effect */}
                <div
                  className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-sky-500/5 to-transparent`}
                />

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl glass flex items-center justify-center mb-4 ${stat.color}`}
                >
                  <stat.icon className="w-6 h-6" />
                </div>

                {/* Number */}
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  isDecimal={stat.isDecimal}
                />

                {/* Label */}
                <p className="text-white/50 text-sm mt-2">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
