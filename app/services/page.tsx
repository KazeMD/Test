"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import {
  Sparkles, Shield, Star, Car, Wrench, Droplets, Zap,
  Clock, DollarSign, Plus, Check, ArrowRight, Truck, Ship, Home
} from "lucide-react";

const allServices = [
  {
    id: "exterior-wash",
    category: "exterior",
    icon: Droplets,
    title: "Basic Exterior Wash",
    tagline: "Crystal Clean Finish",
    description:
      "A thorough hand wash using pH-neutral soap, wheel cleaning, tire shine, and a streak-free glass clean. The perfect maintenance wash.",
    duration: "45–60 min",
    startingPrice: { coupe: 59, sedan: 69, suv: 79, truck: 89, van: 99, rv: 149, boat: 129 },
    color: "from-cyan-500/10",
    iconColor: "text-cyan-400",
    borderColor: "border-cyan-500/20",
    addons: ["Odor Elimination", "Interior Wipe-Down", "Tire Dressing", "Rain-X Treatment"],
    includes: [
      "Hand Wash",
      "Wheel Cleaning",
      "Tire Shine",
      "Glass Cleaning",
      "Door Jambs",
      "Air Dry & Blow Out",
    ],
    image: "https://images.unsplash.com/photo-1605618351925-be7a4ca0e524?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "interior-detail",
    category: "interior",
    icon: Car,
    title: "Interior Detail",
    tagline: "Spotless Sanctuary",
    description:
      "A comprehensive interior restoration. Every surface cleaned, every crack vacuumed, every stain treated. Your cabin will feel factory fresh.",
    duration: "3–4 hrs",
    startingPrice: { coupe: 179, sedan: 199, suv: 249, truck: 269, van: 299, rv: 449, boat: 349 },
    color: "from-emerald-500/10",
    iconColor: "text-emerald-400",
    borderColor: "border-emerald-500/20",
    addons: ["Pet Hair Removal", "Ozone Odor Treatment", "Leather Protection", "UV Dash Treatment"],
    includes: [
      "Full Vacuum",
      "Steam Cleaning",
      "Leather/Vinyl Treatment",
      "Stain Removal",
      "Window Cleaning",
      "Air Vent Cleaning",
      "Door Panel Wipe",
      "Dashboard Conditioning",
    ],
    image: "https://images.unsplash.com/photo-1558618047-f8ad8f1d65a5?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "full-detail",
    category: "combo",
    icon: Sparkles,
    title: "Full Detail",
    tagline: "Complete Transformation",
    description:
      "Our signature full detail combines premium interior and exterior services for a complete vehicle transformation from top to bottom.",
    duration: "5–7 hrs",
    startingPrice: { coupe: 299, sedan: 349, suv: 399, truck: 449, van: 499, rv: 699, boat: 599 },
    color: "from-purple-500/10",
    iconColor: "text-purple-400",
    borderColor: "border-purple-500/20",
    popular: true,
    addons: ["Engine Bay Clean", "Headlight Restoration", "Paint Sealant", "Odor Treatment"],
    includes: [
      "Full Interior Detail",
      "Full Exterior Detail",
      "Hand Wash & Dry",
      "Paint Clay Bar",
      "Paint Sealant",
      "Tire Dressing",
      "All Glass Polished",
      "Photo Documentation",
    ],
    image: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "paint-correction",
    category: "paint",
    icon: Star,
    title: "Paint Correction",
    tagline: "Flawless Clarity",
    description:
      "Machine polishing by certified technicians to eliminate swirl marks, light scratches, oxidation, water spots, and etching. Restore true paint depth.",
    duration: "6–12 hrs",
    startingPrice: { coupe: 499, sedan: 549, suv: 649, truck: 699, van: 799, rv: 1299, boat: 1099 },
    color: "from-yellow-500/10",
    iconColor: "text-yellow-400",
    borderColor: "border-yellow-500/20",
    addons: ["Ceramic Coating Prep", "Full Wash & Decon", "Panel Wipe", "Light Scratch Fill"],
    includes: [
      "Paint Decontamination",
      "Clay Bar Treatment",
      "Machine Compound Stage",
      "Machine Polish Stage",
      "Swirl & Scratch Removal",
      "Water Spot Removal",
      "Oxidation Removal",
      "Paint Depth Test",
    ],
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "ceramic-coating",
    category: "protection",
    icon: Shield,
    title: "Ceramic Coating",
    tagline: "Years of Protection",
    description:
      "Professional ceramic coating installation providing 5–10 years of paint protection, extreme hydrophobic properties, chemical resistance, and show-car gloss.",
    duration: "8–16 hrs",
    startingPrice: { coupe: 899, sedan: 999, suv: 1199, truck: 1299, van: 1499, rv: 2499, boat: 1999 },
    color: "from-sky-500/10",
    iconColor: "text-sky-400",
    borderColor: "border-sky-500/20",
    addons: ["Wheel Ceramic Coating", "Glass Ceramic Coating", "Plastic Trim Coating", "Interior Coating"],
    includes: [
      "Full Decontamination Wash",
      "Clay Bar Treatment",
      "Paint Correction (1-stage)",
      "IPA Panel Wipe",
      "Professional Grade Ceramic",
      "5–10 Year Warranty",
      "Hydrophobic Protection",
      "UV & Chemical Resistance",
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "engine-bay",
    category: "specialty",
    icon: Wrench,
    title: "Engine Bay Cleaning",
    tagline: "Under-Hood Excellence",
    description:
      "Safe engine bay degreasing, hand scrubbing, controlled rinse, and dressing for a clean, factory-appearance engine compartment.",
    duration: "1–2 hrs",
    startingPrice: { coupe: 99, sedan: 99, suv: 129, truck: 149, van: 149, rv: 249, boat: 199 },
    color: "from-orange-500/10",
    iconColor: "text-orange-400",
    borderColor: "border-orange-500/20",
    addons: ["Component Degreasing", "Belt & Hose Condition", "Air Intake Clean"],
    includes: [
      "Degreaser Application",
      "Hand Scrub Detail",
      "Controlled Pressure Rinse",
      "Plastic/Rubber Dressing",
      "Belt Conditioning",
      "Before & After Photos",
    ],
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "headlight-restoration",
    category: "specialty",
    icon: Zap,
    title: "Headlight Restoration",
    tagline: "See the Light Again",
    description:
      "Professional wet sanding, polishing, and UV sealant application to restore clarity to yellowed, hazy headlights. Improves safety and appearance.",
    duration: "1–2 hrs",
    startingPrice: { coupe: 79, sedan: 79, suv: 99, truck: 99, van: 99, rv: 149, boat: 99 },
    color: "from-lime-500/10",
    iconColor: "text-lime-400",
    borderColor: "border-lime-500/20",
    addons: ["UV Sealant Upgrade", "Taillights Included"],
    includes: [
      "Wet Sand (3-stage)",
      "Compound Polish",
      "UV Protection Sealant",
      "Clarity Restoration",
      "Before & After Photos",
    ],
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "fleet-detailing",
    category: "fleet",
    icon: Truck,
    title: "Fleet Detailing",
    tagline: "Professional Fleet Care",
    description:
      "Custom fleet detailing packages for businesses. Keep your entire fleet looking professional with scheduled maintenance programs and volume discounts.",
    duration: "Varies",
    startingPrice: { coupe: 199, sedan: 199, suv: 249, truck: 299, van: 349, rv: 599, boat: 499 },
    color: "from-slate-500/10",
    iconColor: "text-slate-400",
    borderColor: "border-slate-500/20",
    addons: ["Monthly Program", "Branding Protection", "Interior Sanitize"],
    includes: [
      "Volume Pricing",
      "Scheduled Maintenance",
      "Priority Scheduling",
      "Account Manager",
      "Invoicing",
      "Fleet Documentation",
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "rv-detailing",
    category: "specialty",
    icon: Home,
    title: "RV Detailing",
    tagline: "Home Away from Home",
    description:
      "Complete interior and exterior detailing for motorhomes, travel trailers, and campers. Specialized products for fiberglass, rubber roofs, and awnings.",
    duration: "4–8 hrs",
    startingPrice: { coupe: 399, sedan: 399, suv: 449, truck: 499, van: 549, rv: 699, boat: 599 },
    color: "from-teal-500/10",
    iconColor: "text-teal-400",
    borderColor: "border-teal-500/20",
    addons: ["Roof Seal", "Awning Clean", "Slide-Out Treatment"],
    includes: [
      "Full Exterior Wash",
      "Roof Cleaning",
      "Fiberglass Polish",
      "Interior Deep Clean",
      "Awning Cleaning",
      "Compartment Cleaning",
    ],
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "boat-detailing",
    category: "specialty",
    icon: Ship,
    title: "Boat Detailing",
    tagline: "Marine-Grade Clean",
    description:
      "Marine-grade detailing for boats, jet skis, and watercraft. Specialized oxidation removal, waxing, teak cleaning, and vinyl restoration.",
    duration: "3–8 hrs",
    startingPrice: { coupe: 299, sedan: 299, suv: 349, truck: 399, van: 449, rv: 699, boat: 499 },
    color: "from-blue-500/10",
    iconColor: "text-blue-400",
    borderColor: "border-blue-500/20",
    addons: ["Antifouling Prep", "Teak Oil Treatment", "Vinyl Restoration"],
    includes: [
      "Hull Wash & Oxidation Removal",
      "Fiberglass Polishing",
      "Marine Wax Application",
      "Vinyl/Upholstery Clean",
      "Teak Cleaning",
      "Chrome Polishing",
    ],
    image: "https://images.unsplash.com/photo-1558618047-f8ad8f1d65a5?q=80&w=800&auto=format&fit=crop",
  },
];

const categories = [
  { id: "all", label: "All Services" },
  { id: "exterior", label: "Exterior" },
  { id: "interior", label: "Interior" },
  { id: "combo", label: "Full Detail" },
  { id: "paint", label: "Paint" },
  { id: "protection", label: "Ceramic" },
  { id: "specialty", label: "Specialty" },
  { id: "fleet", label: "Fleet" },
];

const vehicleTypes = [
  { id: "sedan", label: "Sedan" },
  { id: "coupe", label: "Coupe" },
  { id: "suv", label: "SUV" },
  { id: "truck", label: "Truck" },
  { id: "van", label: "Van" },
  { id: "rv", label: "RV" },
  { id: "boat", label: "Boat" },
];

function ServiceCard({
  service,
  selectedVehicle,
  index,
  inView,
}: {
  service: (typeof allServices)[0];
  selectedVehicle: keyof (typeof allServices)[0]["startingPrice"];
  index: number;
  inView: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="relative group"
      id={service.id}
    >
      {service.popular && (
        <div className="absolute -top-3 left-6 z-10 bg-gradient-to-r from-sky-500 to-sky-400 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
          MOST POPULAR
        </div>
      )}
      <div className={`card-luxury h-full border ${service.borderColor} bg-gradient-to-br ${service.color} to-transparent`}>
        {/* Image */}
        <div className="relative h-44 -mx-6 -mt-6 mb-6 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url('${service.image}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <div className={`absolute bottom-3 right-3 glass rounded-lg px-2.5 py-1 text-xs font-bold ${service.iconColor}`}>
            From ${service.startingPrice[selectedVehicle]}
          </div>
        </div>

        <div className="flex items-start gap-3 mb-3">
          <div className={`w-10 h-10 rounded-xl glass flex items-center justify-center shrink-0 ${service.iconColor}`}>
            <service.icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg leading-tight">{service.title}</h3>
            <p className={`text-xs font-medium ${service.iconColor}`}>{service.tagline}</p>
          </div>
        </div>

        <p className="text-white/55 text-sm leading-relaxed mb-4">{service.description}</p>

        <div className="flex items-center gap-4 mb-4 text-xs text-white/40">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {service.duration}
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="w-3 h-3" />
            From ${service.startingPrice[selectedVehicle]}
          </div>
        </div>

        {/* Includes */}
        <div className="mb-4">
          <p className="text-white/40 text-xs font-medium uppercase tracking-wide mb-2">Includes</p>
          <ul className="grid grid-cols-2 gap-1.5">
            {service.includes.slice(0, expanded ? undefined : 4).map((item) => (
              <li key={item} className="flex items-center gap-1.5 text-white/60 text-xs">
                <Check className={`w-3 h-3 shrink-0 ${service.iconColor}`} />
                {item}
              </li>
            ))}
          </ul>
          {service.includes.length > 4 && (
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-sky-400 text-xs mt-2 hover:text-sky-300 transition-colors"
            >
              {expanded ? "Show less" : `+${service.includes.length - 4} more`}
            </button>
          )}
        </div>

        {/* Add-ons */}
        {service.addons.length > 0 && (
          <div className="mb-6">
            <p className="text-white/40 text-xs font-medium uppercase tracking-wide mb-2">Popular Add-Ons</p>
            <div className="flex flex-wrap gap-1.5">
              {service.addons.map((addon) => (
                <span key={addon} className="glass text-white/50 text-xs px-2 py-1 rounded-md flex items-center gap-1">
                  <Plus className="w-2.5 h-2.5" />
                  {addon}
                </span>
              ))}
            </div>
          </div>
        )}

        <Link
          href={`/booking?service=${service.id}&vehicle=${selectedVehicle}`}
          className="btn-primary w-full justify-center text-sm py-3"
        >
          Book Now — ${service.startingPrice[selectedVehicle]}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  );
}

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedVehicle, setSelectedVehicle] = useState<
    keyof (typeof allServices)[0]["startingPrice"]
  >("sedan");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const filteredServices =
    activeCategory === "all"
      ? allServices
      : allServices.filter((s) => s.category === activeCategory);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <div className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#060c14] to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.1)_0%,transparent_60%)]" />
        <div className="container-luxury relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-4 block"
          >
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-title text-white mb-6"
          >
            Premium Detailing
            <br />
            <span className="text-gradient-blue">For Every Vehicle</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            Select your vehicle type to see accurate pricing. All services available mobile or at our shop.
          </motion.p>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-20 z-30 bg-black/90 backdrop-blur-xl border-b border-white/5 py-4">
        <div className="container-luxury">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Category filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat.id
                      ? "bg-sky-500 text-white shadow-lg shadow-sky-500/30"
                      : "glass text-white/60 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Vehicle selector */}
            <div className="flex items-center gap-2">
              <span className="text-white/40 text-xs">Vehicle:</span>
              <div className="flex gap-1">
                {vehicleTypes.map((v) => (
                  <button
                    key={v.id}
                    onClick={() =>
                      setSelectedVehicle(
                        v.id as keyof (typeof allServices)[0]["startingPrice"]
                      )
                    }
                    className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                      selectedVehicle === v.id
                        ? "bg-sky-500/20 text-sky-400 border border-sky-500/30"
                        : "text-white/40 hover:text-white"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div ref={ref} className="container-luxury py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              selectedVehicle={selectedVehicle}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>

      {/* Fleet CTA */}
      <div className="container-luxury pb-16">
        <div className="glass rounded-2xl p-8 md:p-12 text-center border border-sky-500/10">
          <h2 className="text-2xl font-bold text-white mb-3">Fleet & Commercial Accounts</h2>
          <p className="text-white/50 mb-6 max-w-xl mx-auto">
            Manage multiple vehicles? We offer volume discounts, scheduled maintenance programs, and dedicated account management.
          </p>
          <Link href="/contact?type=fleet" className="btn-primary inline-flex">
            Get Fleet Pricing
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
