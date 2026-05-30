"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Award, Shield, Users, Car, Heart, Check } from "lucide-react";

const team = [
  {
    name: "Correy Johnson",
    role: "Owner & Master Detailer",
    bio: "12+ years of professional detailing experience. IDA Certified. Passionate about automotive perfection.",
    certifications: ["IDA Certified", "Ceramic Coating Certified", "Paint Correction Specialist"],
    avatar: "C",
    color: "from-sky-500 to-sky-700",
  },
  {
    name: "Marcus Williams",
    role: "Lead Technician",
    bio: "8 years specializing in ceramic coatings and paint correction. Trained by industry leaders.",
    certifications: ["Paint Correction Cert.", "Gyeon Certified", "Chemical Guys Pro"],
    avatar: "M",
    color: "from-purple-500 to-purple-700",
  },
  {
    name: "Alex Rodriguez",
    role: "Interior Specialist",
    bio: "Expert in leather restoration, fabric protection, and odor elimination. OCD-level attention to detail.",
    certifications: ["Leather Restoration Cert.", "Steam Clean Specialist"],
    avatar: "A",
    color: "from-emerald-500 to-emerald-700",
  },
  {
    name: "James Thompson",
    role: "Ceramic Coating Specialist",
    bio: "Certified applicator for top ceramic brands. Meticulous preparation process guarantees flawless results.",
    certifications: ["CarPro Certified", "Xpel Certified", "GTECHNIQ Pro"],
    avatar: "J",
    color: "from-amber-500 to-amber-700",
  },
];

const certifications = [
  "International Detailing Association (IDA) Certified",
  "Gyeon Authorized Installer",
  "CarPro Certified Detailer",
  "Xpel Certified Installer",
  "Chemical Guys Pro Series",
  "GTECHNIQ Professional Member",
  "Fully Licensed & Insured",
  "Better Business Bureau A+ Rating",
];

const values = [
  { icon: Star, title: "Premium Quality", desc: "We use only professional-grade, trusted products from top brands. No shortcuts, ever." },
  { icon: Shield, title: "Guaranteed Work", desc: "Every service backed by our satisfaction guarantee. If you're not happy, we make it right." },
  { icon: Heart, title: "Passion for Cars", desc: "We treat every vehicle with the same care as our own. Your car is our canvas." },
  { icon: Users, title: "Trusted by Thousands", desc: "Over 2,500 satisfied customers and 847 five-star reviews. Results speak for themselves." },
];

export default function AboutPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <div className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-15"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1619405399517-d7fce0f13302?q=80&w=1600')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        </div>
        <div className="container-luxury relative z-10 max-w-4xl">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-4 block"
          >
            About Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="section-title text-white mb-6"
          >
            We're Not Just
            <br />
            <span className="text-gradient-blue">Car Washers</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-xl leading-relaxed max-w-2xl"
          >
            Correy's Automotive Detailing was founded on a simple belief: every vehicle deserves expert care and the owner deserves honesty, transparency, and results that exceed expectations.
          </motion.p>
        </div>
      </div>

      {/* Our Story */}
      <div className="container-luxury py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              Built on <span className="text-gradient-blue">Passion & Precision</span>
            </h2>
            <div className="space-y-4 text-white/60 leading-relaxed">
              <p>
                Correy started detailing cars out of his garage in 2016 with a pressure washer, a dream, and an obsessive attention to detail. What began as a weekend hobby quickly became a reputation in the community.
              </p>
              <p>
                Today, Correy's Automotive Detailing is a full-service professional operation with a team of certified technicians, a fully-equipped mobile fleet, and a shop-based service center. We handle everything from basic maintenance washes to multi-day paint correction and ceramic coating installations.
              </p>
              <p>
                Our clients include everyday drivers, car enthusiasts, collectors, dealerships, and commercial fleets. What they all have in common: they trust us with their most valuable vehicles.
              </p>
            </div>
          </div>
          <div className="relative">
            <div
              className="aspect-[4/3] rounded-2xl bg-cover bg-center"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1605618351925-be7a4ca0e524?q=80&w=800')" }}
            />
            <div className="absolute -bottom-4 -left-4 glass rounded-xl p-4 border border-sky-500/20">
              <p className="text-sky-400 text-2xl font-black">8+ Years</p>
              <p className="text-white/60 text-xs">Of premium detailing</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-10">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="card-luxury text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-sky-500/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-sky-400" />
                </div>
                <h3 className="text-white font-bold mb-2">{v.title}</h3>
                <p className="text-white/50 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div ref={ref} className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-2">Meet Our Team</h2>
          <p className="text-white/50 text-center mb-10">Certified professionals who care about your vehicle as much as you do.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="card-luxury text-center group"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-2xl font-black mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  {member.avatar}
                </div>
                <h3 className="text-white font-bold mb-0.5">{member.name}</h3>
                <p className="text-sky-400 text-xs mb-3">{member.role}</p>
                <p className="text-white/50 text-xs leading-relaxed mb-4">{member.bio}</p>
                <div className="space-y-1">
                  {member.certifications.map((cert) => (
                    <div key={cert} className="flex items-center gap-1.5 text-xs text-white/40">
                      <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                      {cert}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Certifications & <span className="text-gradient-blue">Credentials</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl mx-auto">
            {certifications.map((cert) => (
              <div key={cert} className="flex items-center gap-3 glass rounded-xl p-3">
                <Award className="w-5 h-5 text-sky-400 shrink-0" />
                <span className="text-white/70 text-sm">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
