"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Marcus T.",
    vehicle: "2022 BMW M4",
    service: "Full Detail + Ceramic Coating",
    rating: 5,
    text: "Absolutely incredible work. My M4 looks better than the day I bought it. Correy's team spent 14 hours on a full detail and ceramic coating — the paint correction alone was worth every penny. Highly recommend to anyone serious about their car.",
    avatar: "M",
    platform: "Google",
    date: "2 weeks ago",
  },
  {
    name: "Ashley R.",
    vehicle: "2021 Range Rover",
    service: "Interior Detail",
    rating: 5,
    text: "My kids completely destroyed the interior of my Range Rover over 3 years. I honestly thought it was beyond help. Correy's brought it back to like-new condition — the leather looks amazing and the smell is completely gone. Worth every cent.",
    avatar: "A",
    platform: "Google",
    date: "1 month ago",
  },
  {
    name: "James K.",
    vehicle: "2023 Porsche 911",
    service: "Paint Correction + Ceramic Coating",
    rating: 5,
    text: "Professional, thorough, and absolutely perfectionist-level work. My 911 had some swirl marks that were bugging me. After the paint correction and coating, it's flawless. These guys clearly love what they do.",
    avatar: "J",
    platform: "Google",
    date: "3 weeks ago",
  },
  {
    name: "Diana M.",
    vehicle: "2020 Tesla Model 3",
    service: "Full Detail",
    rating: 5,
    text: "Found Correy's through a friend and I'm so glad I did. They were on time, professional, and the results speak for themselves. My Tesla looks showroom fresh. Already booked my next appointment!",
    avatar: "D",
    platform: "Google",
    date: "1 week ago",
  },
  {
    name: "Robert S.",
    vehicle: "2019 Ford F-250",
    service: "Full Detail + Engine Bay",
    rating: 5,
    text: "Work truck detailing done right. They got years of job-site grime out of the interior and the engine bay looks factory clean. These guys don't cut corners. Will be a repeat customer for sure.",
    avatar: "R",
    platform: "Google",
    date: "2 months ago",
  },
  {
    name: "Sophia L.",
    vehicle: "2022 Audi Q7",
    service: "Ceramic Coating",
    rating: 5,
    text: "I was hesitant to spend this much on a coating but after seeing my Q7 after the treatment, I completely understand why it costs what it does. Rain sheets off like magic. The gloss is unreal. Zero regrets.",
    avatar: "S",
    platform: "Google",
    date: "5 days ago",
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section ref={ref} className="relative py-24 bg-[#060a0e] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(14,165,233,0.06)_0%,transparent_60%)]" />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-5 h-5 text-white/40 font-bold text-sm">G</div>
            <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase">
              Google Reviews
            </span>
          </div>
          <h2 className="section-title text-white mb-4">
            What Our Customers
            <br />
            <span className="text-gradient-blue">Are Saying</span>
          </h2>

          {/* Overall rating */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-white text-2xl font-bold">4.9</span>
            <span className="text-white/40">based on 847 reviews</span>
          </div>
        </motion.div>

        {/* Testimonials grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card-luxury relative group"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-sky-500/20" />

              <div className="flex items-center gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-white/70 text-sm leading-relaxed mb-6">"{review.text}"</p>

              <div className="flex items-center justify-between mt-auto">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-sky-700 flex items-center justify-center text-white font-bold">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{review.name}</p>
                    <p className="text-white/40 text-xs">{review.vehicle}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white/30 text-xs">{review.platform}</div>
                  <div className="text-white/30 text-xs">{review.date}</div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-white/5">
                <span className="text-sky-400/60 text-xs">{review.service}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="md:hidden">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="card-luxury"
          >
            <div className="flex items-center gap-1 mb-4">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              "{testimonials[activeIndex].text}"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-sky-700 flex items-center justify-center text-white font-bold">
                {testimonials[activeIndex].avatar}
              </div>
              <div>
                <p className="text-white font-semibold">{testimonials[activeIndex].name}</p>
                <p className="text-white/40 text-sm">{testimonials[activeIndex].vehicle}</p>
              </div>
            </div>
          </motion.div>

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-white/40 text-sm">
              {activeIndex + 1} / {testimonials.length}
            </span>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
