"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const beforeAfterPairs = [
  {
    label: "Paint Correction",
    before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1605618351925-be7a4ca0e524?q=80&w=800&auto=format&fit=crop",
    vehicle: "2019 BMW M3",
  },
  {
    label: "Full Interior Detail",
    before: "https://images.unsplash.com/photo-1558618047-f8ad8f1d65a5?q=80&w=800&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800&auto=format&fit=crop",
    vehicle: "2021 Mercedes S-Class",
  },
  {
    label: "Ceramic Coating",
    before: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800&auto=format&fit=crop",
    after: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800&auto=format&fit=crop",
    vehicle: "2022 Porsche 911",
  },
];

function BeforeAfterSlider({
  before,
  after,
  label,
  vehicle,
}: {
  before: string;
  after: string;
  label: string;
  vehicle: string;
}) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updateSlider = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pos = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(5, Math.min(95, pos)));
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    updateSlider(e.clientX);
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging.current) updateSlider(e.clientX);
    },
    [updateSlider]
  );

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (e.touches[0]) updateSlider(e.touches[0].clientX);
    },
    [updateSlider]
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchmove", handleTouchMove);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp, handleTouchMove]);

  return (
    <div className="relative group">
      <div className="before-after-container rounded-2xl overflow-hidden" ref={containerRef}>
        {/* After (full width, behind) */}
        <div
          className="w-full aspect-[4/3] bg-cover bg-center"
          style={{ backgroundImage: `url('${after}')` }}
        />

        {/* Before (slider portion) */}
        <div
          className="before-after-slider"
          style={{ width: `${sliderPos}%` }}
        >
          <div
            className="w-full h-full bg-cover bg-center aspect-[4/3]"
            style={{
              backgroundImage: `url('${before}')`,
              width: `${100 / (sliderPos / 100)}%`,
            }}
          />
        </div>

        {/* Drag handle */}
        <div
          className="absolute top-0 bottom-0 flex items-center justify-center cursor-ew-resize z-10"
          style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
          onMouseDown={handleMouseDown}
          onTouchStart={(e) => {
            if (e.touches[0]) updateSlider(e.touches[0].clientX);
          }}
        >
          <div className="w-1 h-full bg-sky-400/80" />
          <div className="absolute w-10 h-10 rounded-full bg-sky-500 border-2 border-white flex items-center justify-center shadow-lg shadow-sky-500/30">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="white">
              <path d="M5 3L1 8l4 5M11 3l4 5-4 5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute bottom-4 left-4 glass-blue px-3 py-1 rounded-lg">
          <span className="text-white/70 text-xs font-medium">BEFORE</span>
        </div>
        <div className="absolute bottom-4 right-4 glass-blue px-3 py-1 rounded-lg">
          <span className="text-sky-300 text-xs font-medium">AFTER</span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="text-white font-semibold">{label}</p>
          <p className="text-white/40 text-sm">{vehicle}</p>
        </div>
        <div className="text-sky-400 text-sm">Drag to compare →</div>
      </div>
    </div>
  );
}

export function BeforeAfterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 bg-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.05)_0%,transparent_60%)]" />

      <div className="container-luxury relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-3 block">
            Before & After
          </span>
          <h2 className="section-title text-white mb-4">
            See The
            <br />
            <span className="text-gradient-blue">Transformation</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Drag the slider to reveal the dramatic difference our detailing services make.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {beforeAfterPairs.map((pair, index) => (
            <motion.div
              key={pair.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <BeforeAfterSlider {...pair} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link href="/gallery" className="btn-outline inline-flex items-center gap-2">
            View Full Gallery
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
