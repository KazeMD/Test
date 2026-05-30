"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Menu,
  X,
  ChevronDown,
  Phone,
  Calendar,
  Shield,
  Sparkles,
  Wrench,
  Star,
} from "lucide-react";

const services = [
  { name: "Full Detail", href: "/services#full-detail", icon: Sparkles },
  { name: "Ceramic Coating", href: "/services#ceramic-coating", icon: Shield },
  { name: "Paint Correction", href: "/services#paint-correction", icon: Star },
  { name: "Interior Detail", href: "/services#interior-detail", icon: Car },
  { name: "Engine Bay Cleaning", href: "/services#engine-bay", icon: Wrench },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Shop", href: "/shop" },
  { name: "Contact", href: "/contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/90 backdrop-blur-xl border-b border-white/5 shadow-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="container-luxury">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center glow-blue-sm group-hover:glow-blue transition-all duration-300">
                  <Car className="w-5 h-5 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-sky-400 animate-pulse" />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-none tracking-tight">
                  CORREY'S
                </div>
                <div className="text-sky-400 text-xs font-medium tracking-widest uppercase">
                  Automotive Detailing
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <div key={link.name} className="relative group">
                  {link.hasDropdown ? (
                    <button
                      className={`nav-link flex items-center gap-1 ${
                        pathname.startsWith("/services") ? "text-white" : ""
                      }`}
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      {link.name}
                      <ChevronDown className="w-3 h-3 transition-transform group-hover:rotate-180" />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className={`nav-link ${pathname === link.href ? "text-white" : ""}`}
                    >
                      {link.name}
                      {pathname === link.href && (
                        <motion.div
                          layoutId="nav-indicator"
                          className="absolute -bottom-1 left-0 right-0 h-px bg-sky-400"
                        />
                      )}
                    </Link>
                  )}

                  {/* Services Dropdown */}
                  {link.hasDropdown && (
                    <AnimatePresence>
                      {servicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-56 glass rounded-xl overflow-hidden shadow-2xl border border-white/10"
                          onMouseEnter={() => setServicesOpen(true)}
                          onMouseLeave={() => setServicesOpen(false)}
                        >
                          {services.map((service) => (
                            <Link
                              key={service.name}
                              href={service.href}
                              className="flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-sky-500/10 transition-all duration-200"
                            >
                              <service.icon className="w-4 h-4 text-sky-400" />
                              {service.name}
                            </Link>
                          ))}
                          <div className="border-t border-white/10 p-2">
                            <Link
                              href="/services"
                              className="block text-center text-xs text-sky-400 hover:text-sky-300 py-1 font-medium"
                            >
                              View All Services →
                            </Link>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Right side CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="tel:+15550000000"
                className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-sky-400" />
                (555) 000-0000
              </a>
              <Link href="/booking" className="btn-primary text-sm px-5 py-2.5">
                <Calendar className="w-4 h-4" />
                Book Now
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col h-full pt-24 px-6 pb-6">
              <nav className="flex flex-col gap-2 flex-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      className="block py-4 text-xl font-semibold text-white/80 hover:text-white border-b border-white/5 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="space-y-3">
                <a
                  href="tel:+15550000000"
                  className="flex items-center justify-center gap-2 w-full py-4 glass rounded-xl text-white/70"
                >
                  <Phone className="w-4 h-4 text-sky-400" />
                  (555) 000-0000
                </a>
                <Link href="/booking" className="btn-primary w-full justify-center py-4">
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
