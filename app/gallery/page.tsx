"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Filter, ChevronLeft, ChevronRight, X } from "lucide-react";

const categories = [
  { id: "all", label: "All Work" },
  { id: "exterior", label: "Exterior" },
  { id: "interior", label: "Interior" },
  { id: "paint-correction", label: "Paint Correction" },
  { id: "ceramic-coating", label: "Ceramic Coating" },
  { id: "engine-bay", label: "Engine Bay" },
];

const galleryItems = [
  {
    id: 1, category: "paint-correction", vehicle: "2021 BMW M4", service: "Paint Correction + Ceramic",
    before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800",
    after: "https://images.unsplash.com/photo-1605618351925-be7a4ca0e524?q=80&w=800",
  },
  {
    id: 2, category: "interior", vehicle: "2020 Range Rover", service: "Full Interior Detail",
    before: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800",
    after: "https://images.unsplash.com/photo-1558618047-f8ad8f1d65a5?q=80&w=800",
  },
  {
    id: 3, category: "ceramic-coating", vehicle: "2022 Porsche 911", service: "Ceramic Coating",
    before: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800",
    after: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800",
  },
  {
    id: 4, category: "exterior", vehicle: "2019 Mercedes E63", service: "Full Exterior Detail",
    before: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800",
    after: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800",
  },
  {
    id: 5, category: "engine-bay", vehicle: "2023 Mustang GT", service: "Engine Bay Detail",
    before: "https://images.unsplash.com/photo-1558618047-f8ad8f1d65a5?q=80&w=800",
    after: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?q=80&w=800",
  },
  {
    id: 6, category: "paint-correction", vehicle: "2020 Audi RS7", service: "3-Stage Paint Correction",
    before: "https://images.unsplash.com/photo-1605618351925-be7a4ca0e524?q=80&w=800",
    after: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800",
  },
  {
    id: 7, category: "interior", vehicle: "2022 Tesla Model X", service: "Interior Detail",
    before: "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?q=80&w=800",
    after: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=800",
  },
  {
    id: 8, category: "ceramic-coating", vehicle: "2021 Ferrari 488", service: "Ceramic Coating",
    before: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800",
    after: "https://images.unsplash.com/photo-1605618351925-be7a4ca0e524?q=80&w=800",
  },
  {
    id: 9, category: "exterior", vehicle: "2023 F-250 King Ranch", service: "Full Detail",
    before: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800",
    after: "https://images.unsplash.com/photo-1558618047-f8ad8f1d65a5?q=80&w=800",
  },
];

function BeforeAfterCard({
  item,
  onClick,
}: {
  item: (typeof galleryItems)[0];
  onClick: () => void;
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

  return (
    <div className="group cursor-pointer" onClick={onClick}>
      <div
        className="relative overflow-hidden rounded-xl aspect-[4/3] before-after-container"
        ref={containerRef}
        onMouseDown={(e) => {
          isDragging.current = true;
          updateSlider(e.clientX);
          e.stopPropagation();
        }}
        onMouseMove={(e) => isDragging.current && updateSlider(e.clientX)}
        onMouseUp={() => (isDragging.current = false)}
        onMouseLeave={() => (isDragging.current = false)}
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url('${item.after}')` }}
        />
        <div
          className="before-after-slider"
          style={{ width: `${sliderPos}%` }}
        >
          <div
            className="h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('${item.before}')`,
              width: `${100 / (sliderPos / 100)}%`,
            }}
          />
        </div>
        <div
          className="absolute top-0 bottom-0 flex items-center justify-center z-10 cursor-ew-resize"
          style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-0.5 h-full bg-sky-400/80" />
          <div className="absolute w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center shadow-lg">
            <ChevronLeft className="w-3 h-3 text-white absolute -left-0.5" />
            <ChevronRight className="w-3 h-3 text-white absolute -right-0.5" />
          </div>
        </div>
        <div className="absolute bottom-3 left-3 bg-black/70 px-2 py-1 rounded text-xs text-white/70">BEFORE</div>
        <div className="absolute bottom-3 right-3 bg-sky-500/70 px-2 py-1 rounded text-xs text-white">AFTER</div>
      </div>
      <div className="mt-3">
        <p className="text-white font-semibold text-sm">{item.vehicle}</p>
        <p className="text-white/40 text-xs">{item.service}</p>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxItem, setLightboxItem] = useState<(typeof galleryItems)[0] | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const filtered =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((i) => i.category === activeCategory);

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero */}
      <div className="relative py-14 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#060c14] to-black" />
        <div className="container-luxury relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-title text-white mb-3"
          >
            Before & After <span className="text-gradient-blue">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/50 max-w-xl mx-auto"
          >
            Drag the sliders to see the transformation. Real results from real customers.
          </motion.p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-20 z-30 bg-black/90 backdrop-blur-xl border-b border-white/5 py-4">
        <div className="container-luxury">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <Filter className="w-4 h-4 text-white/40 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? "bg-sky-500 text-white"
                    : "glass text-white/60 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div ref={ref} className="container-luxury py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.07 }}
            >
              <BeforeAfterCard item={item} onClick={() => setLightboxItem(item)} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 rounded-full glass flex items-center justify-center text-white"
            onClick={() => setLightboxItem(null)}
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div
                  className="aspect-[4/3] rounded-xl bg-cover bg-center"
                  style={{ backgroundImage: `url('${lightboxItem.before}')` }}
                />
                <p className="text-white/60 text-sm text-center mt-2">BEFORE</p>
              </div>
              <div>
                <div
                  className="aspect-[4/3] rounded-xl bg-cover bg-center"
                  style={{ backgroundImage: `url('${lightboxItem.after}')` }}
                />
                <p className="text-sky-400 text-sm text-center mt-2">AFTER</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-white font-bold text-xl">{lightboxItem.vehicle}</p>
              <p className="text-white/50">{lightboxItem.service}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
