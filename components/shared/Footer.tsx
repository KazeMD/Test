import Link from "next/link";
import { Car, Phone, Mail, MapPin, Facebook, Instagram, Youtube, Star } from "lucide-react";

const footerLinks = {
  Services: [
    { name: "Full Detail", href: "/services#full-detail" },
    { name: "Interior Detail", href: "/services#interior-detail" },
    { name: "Paint Correction", href: "/services#paint-correction" },
    { name: "Ceramic Coating", href: "/services#ceramic-coating" },
    { name: "Engine Bay Cleaning", href: "/services#engine-bay" },
    { name: "Fleet Detailing", href: "/services#fleet" },
  ],
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Reviews", href: "/about#reviews" },
    { name: "Careers", href: "/about#careers" },
    { name: "Blog", href: "/blog" },
  ],
  Account: [
    { name: "Customer Portal", href: "/portal" },
    { name: "Book Appointment", href: "/booking" },
    { name: "Membership Plans", href: "/membership" },
    { name: "Gift Cards", href: "/shop#gift-cards" },
    { name: "Employee Login", href: "/employee" },
  ],
  Legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cancellation Policy", href: "/cancellation" },
    { name: "Sitemap", href: "/sitemap.xml" },
  ],
};

const seoPages = [
  { name: "Auto Detailing Near Me", href: "/auto-detailing" },
  { name: "Ceramic Coating Near Me", href: "/ceramic-coating" },
  { name: "Paint Correction Near Me", href: "/paint-correction" },
  { name: "Mobile Detailing Near Me", href: "/mobile-detailing" },
  { name: "Interior Detailing Near Me", href: "/interior-detailing" },
];

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/5 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-sky-950/20 to-transparent pointer-events-none" />

      <div className="container-luxury relative z-10">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-lg leading-none">CORREY'S</div>
                <div className="text-sky-400 text-xs font-medium tracking-widest">
                  Automotive Detailing
                </div>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Premium automotive detailing, paint correction, and ceramic coating services.
              We treat every vehicle like our own.
            </p>
            {/* Stars */}
            <div className="flex items-center gap-1 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-white/60 text-sm ml-2">4.9/5</span>
            </div>
            <p className="text-white/40 text-xs mb-6">Based on 847+ Google reviews</p>
            {/* Social */}
            <div className="flex items-center gap-3">
              {[
                { icon: Facebook, href: "#", label: "Facebook" },
                { icon: Instagram, href: "#", label: "Instagram" },
                { icon: Youtube, href: "#", label: "YouTube" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/50 hover:text-sky-400 hover:border-sky-500/30 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">
                {category}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-white/50 hover:text-sky-400 text-sm transition-colors duration-200"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact bar */}
        <div className="py-6 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: Phone, label: "(555) 000-0000", href: "tel:+15550000000" },
            { icon: Mail, label: "info@correysdetailing.com", href: "mailto:info@correysdetailing.com" },
            { icon: MapPin, label: "123 Main St, City, State 12345", href: "#" },
          ].map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-3 text-white/50 hover:text-white text-sm transition-colors"
            >
              <Icon className="w-4 h-4 text-sky-400 shrink-0" />
              {label}
            </a>
          ))}
        </div>

        {/* SEO links */}
        <div className="py-4 border-t border-white/5">
          <div className="flex flex-wrap gap-4">
            {seoPages.map((page) => (
              <Link
                key={page.name}
                href={page.href}
                className="text-white/30 hover:text-white/60 text-xs transition-colors"
              >
                {page.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs text-center">
            © {new Date().getFullYear()} Correy's Automotive Detailing. All rights reserved.
          </p>
          <p className="text-white/20 text-xs">
            Serving the greater metro area | Licensed & Insured
          </p>
        </div>
      </div>
    </footer>
  );
}
