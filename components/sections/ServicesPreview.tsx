"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,
  Shield,
  Star,
  Car,
  Wrench,
  Droplets,
  Zap,
  Eye,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    id: "exterior",
    icon: Droplets,
    title: "Exterior Detail",
    tagline: "Showroom Perfection",
    description:
      "Hand wash, clay bar treatment, wheel cleaning, tire shine, and UV paint protection for a mirror-like finish.",
    duration: "2–3 hrs",
    startingPrice: "$149",
    popular: false,
    color: "from-sky-500/20 to-sky-600/5",
    borderColor: "border-sky-500/20",
    iconColor: "text-sky-400",
    features: ["Hand Wash", "Clay Bar", "Wheel Cleaning", "Tire Shine", "Paint Protection"],
    image: "https://images.unsplash.com/photo-1605618351925-be7a4ca0e524?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "interior",
    icon: Car,
    title: "Interior Detail",
    tagline: "Like New Inside",
    description:
      "Deep vacuum, steam cleaning, leather treatment, stain removal, and odor elimination for a spotless cabin.",
    duration: "3–4 hrs",
    startingPrice: "$199",
    popular: false,
    color: "from-emerald-500/20 to-emerald-600/5",
    borderColor: "border-emerald-500/20",
    iconColor: "text-emerald-400",
    features: ["Deep Vacuum", "Steam Clean", "Leather Treatment", "Stain Removal", "Odor Elimination"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "full-detail",
    icon: Sparkles,
    title: "Full Detail",
    tagline: "Complete Transformation",
    description:
      "Our signature inside-and-out treatment combining full interior and exterior detailing for total vehicle restoration.",
    duration: "5–7 hrs",
    startingPrice: "$299",
    popular: true,
    color: "from-purple-500/20 to-purple-600/5",
    borderColor: "border-purple-500/20",
    iconColor: "text-purple-400",
    features: ["Full Interior", "Full Exterior", "Paint Polish", "Odor Treatment", "Tire Dressing"],
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "paint-correction",
    icon: Star,
    title: "Paint Correction",
    tagline: "Flawless Finish",
    description:
      "Machine polishing to eliminate swirl marks, scratches, oxidation, and water spots. Restore factory gloss.",
    duration: "6–12 hrs",
    startingPrice: "$499",
    popular: false,
    color: "from-yellow-500/20 to-yellow-600/5",
    borderColor: "border-yellow-500/20",
    iconColor: "text-yellow-400",
    features: ["Swirl Removal", "Scratch Repair", "Oxidation Fix", "Paint Leveling", "High Gloss Polish"],
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "ceramic-coating",
    icon: Shield,
    title: "Ceramic Coating",
    tagline: "Years of Protection",
    description:
      "Professional-grade ceramic coating providing multi-year paint protection, water repellency, and gloss enhancement.",
    duration: "8–16 hrs",
    startingPrice: "$899",
    popular: false,
    color: "from-sky-600/20 to-blue-600/5",
    borderColor: "border-sky-600/20",
    iconColor: "text-sky-300",
    features: ["5–10 Year Protection", "Hydrophobic Coating", "UV Protection", "Gloss Enhancement", "Certified Installer"],
    image: "https://images.unsplash.com/photo-1558618047-f8ad8f1d65a5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "engine-bay",
    icon: Wrench,
    title: "Engine Bay",
    tagline: "Clean Under The Hood",
    description:
      "Safe engine bay degreasing, cleaning, and dressing to keep your engine looking factory fresh.",
    duration: "1–2 hrs",
    startingPrice: "$99",
    popular: false,
    color: "from-orange-500/20 to-orange-600/5",
    borderColor: "border-orange-500/20",
    iconColor: "text-orange-400",
    features: ["Degreasing", "Pressure Wash", "Component Dressing", "Belt Conditioning", "Photo Documentation"],
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=1200&auto=format&fit=crop",
  },
];

export function ServicesPreview() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 bg-[#080c10] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-sky-950/10 to-transparent pointer-events-none" />

      <div className="container-luxury relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
              Our Services
            </span>
            <h2 className="section-title text-white">
              Premium Detailing
              <br />
              <span className="text-gradient-blue">For Every Vehicle</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              href="/services"
              className="btn-outline flex items-center gap-2 whitespace-nowrap"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 bg-gradient-to-r from-sky-500 to-sky-400 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                  MOST POPULAR
                </div>
              )}
              <div
                className={`card-luxury h-full overflow-hidden border ${service.borderColor} bg-gradient-to-br ${service.color}`}
              >
                {/* Service image */}
                <div className="relative h-48 -mx-6 -mt-6 mb-6 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                    style={{ backgroundImage: `url('${service.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                  {/* Icon overlay */}
                  <div className="absolute bottom-4 left-6 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl glass flex items-center justify-center ${service.iconColor}`}>
                      <service.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs">{service.tagline}</div>
                    </div>
                  </div>

                  {/* Price badge */}
                  <div className="absolute top-4 right-4 glass-blue rounded-lg px-3 py-1">
                    <span className="text-sky-300 text-sm font-bold">From {service.startingPrice}</span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-white font-bold text-xl mb-2">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed mb-4">{service.description}</p>

                {/* Duration */}
                <div className="flex items-center gap-2 text-white/40 text-xs mb-4">
                  <Eye className="w-3 h-3" />
                  Duration: {service.duration}
                </div>

                {/* Features */}
                <ul className="space-y-1.5 mb-6">
                  {service.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-white/60 text-sm">
                      <Zap className={`w-3 h-3 shrink-0 ${service.iconColor}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={`/booking?service=${service.id}`}
                  className={`btn-primary w-full justify-center text-sm py-3`}
                >
                  Book This Service
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
