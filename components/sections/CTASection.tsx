"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Calendar, Phone, ArrowRight, Shield, Star, Clock } from "lucide-react";

export function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-950 via-black to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(14,165,233,0.2)_0%,transparent_50%)]" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(rgba(14,165,233,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(14,165,233,0.5) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="container-luxury relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-4 block">
              Ready to Transform Your Vehicle?
            </span>

            <h2 className="section-title text-white mb-6">
              Book Your Appointment
              <br />
              <span className="text-gradient-blue">Today</span>
            </h2>

            <p className="text-white/60 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
              Experience the difference professional detailing makes. Your vehicle deserves the best — and so do you.
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
              {[
                { icon: Shield, text: "Licensed & Insured" },
                { icon: Star, text: "4.9★ on Google" },
                { icon: Clock, text: "Same-Day Available" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/50 text-sm">
                  <Icon className="w-4 h-4 text-sky-400" />
                  {text}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/booking" className="btn-primary text-lg px-10 py-5 w-full sm:w-auto justify-center">
                <Calendar className="w-5 h-5" />
                Book Appointment
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="tel:+15550000000"
                className="btn-outline text-lg px-10 py-5 w-full sm:w-auto justify-center"
              >
                <Phone className="w-5 h-5" />
                Call (555) 000-0000
              </a>
            </div>

            <p className="text-white/30 text-sm mt-6">
              Small deposit required at booking. Satisfaction guaranteed or we make it right.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
