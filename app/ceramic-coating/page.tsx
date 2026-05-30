import { Metadata } from "next";
import Link from "next/link";
import { Shield, Check, Star, ArrowRight, Clock, DollarSign } from "lucide-react";

export const metadata: Metadata = {
  title: "Ceramic Coating Near Me | Professional Ceramic Coating Service",
  description:
    "Professional ceramic coating services starting at $899. 5-10 year protection, hydrophobic technology, UV resistance. Certified installers. Book online today.",
  keywords: [
    "ceramic coating near me",
    "professional ceramic coating",
    "nano ceramic coating",
    "paint protection coating",
    "ceramic coating service",
    "ceramic coating installers",
    "ceramic coating warranty",
  ],
  openGraph: {
    title: "Ceramic Coating Near Me | Correy's Automotive Detailing",
    description: "Professional ceramic coating with 5-10 year warranty. Certified installers. Book your consultation today.",
  },
};

const benefits = [
  "5–10 Year Paint Protection",
  "Extreme Hydrophobic Properties",
  "UV Resistance & Anti-Fade",
  "Chemical & Bird Dropping Resistance",
  "Scratch & Swirl Resistance",
  "Deep Gloss Enhancement",
  "Easy Maintenance",
  "Certified Installer Warranty",
];

const packages = [
  {
    name: "Entry Package",
    protection: "2-Year Protection",
    price: "$699",
    vehicles: "Sedans & Coupes",
    includes: ["1-Stage Paint Correction", "Full Decontamination", "Gyeon Base Coat", "2-Year Warranty"],
  },
  {
    name: "Professional Package",
    protection: "5-Year Protection",
    price: "$999",
    vehicles: "All vehicle types",
    popular: true,
    includes: ["2-Stage Paint Correction", "Full Decontamination", "CarPro CQuartz UK", "Wheel Coating", "5-Year Warranty"],
  },
  {
    name: "Elite Package",
    protection: "10-Year Protection",
    price: "$1,799",
    vehicles: "All vehicle types",
    includes: ["3-Stage Paint Correction", "Full Decontamination", "GTECHNIQ Crystal Serum Ultra", "Full Exterior Coating", "10-Year Warranty"],
  },
];

export default function CeramicCoatingPage() {
  return (
    <div className="min-h-screen bg-black pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Ceramic Coating",
            provider: { "@type": "LocalBusiness", name: "Correy's Automotive Detailing" },
            description: "Professional ceramic coating service providing 5-10 years of paint protection.",
            offers: { "@type": "Offer", priceRange: "$699–$1799" },
          }),
        }}
      />

      {/* Hero */}
      <div className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-950/30 to-black" />
        <div className="container-luxury relative z-10 max-w-5xl">
          <div className="inline-flex items-center gap-2 glass-blue rounded-full px-4 py-2 mb-6">
            <Shield className="w-4 h-4 text-sky-400" />
            <span className="text-sky-300 text-sm">Certified Ceramic Coating Installers</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
            Professional Ceramic
            <br />
            <span className="text-gradient-blue">Coating Service</span>
          </h1>
          <p className="text-white/60 text-xl mb-8 max-w-2xl leading-relaxed">
            Industry-leading ceramic coatings providing up to 10 years of paint protection. Extreme hydrophobic properties, chemical resistance, and show-car gloss — guaranteed by certified installers.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/booking?service=ceramic-coating" className="btn-primary text-base px-8 py-4">
              Book Ceramic Coating
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="btn-outline px-8 py-4">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="container-luxury py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-10">
          Why Choose Ceramic Coating?
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {benefits.map((b) => (
            <div key={b} className="card-luxury flex items-center gap-3">
              <Check className="w-4 h-4 text-sky-400 shrink-0" />
              <span className="text-white/80 text-sm">{b}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Packages */}
      <div className="container-luxury py-8 pb-20">
        <h2 className="text-3xl font-bold text-white text-center mb-10">
          Ceramic Coating Packages
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {packages.map((pkg) => (
            <div key={pkg.name} className={`card-luxury relative ${pkg.popular ? "border-sky-500/40 ring-1 ring-sky-500/20" : ""}`}>
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-sky-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}
              <div className="mb-4">
                <p className="text-sky-400 text-xs font-semibold mb-1">{pkg.protection}</p>
                <h3 className="text-white font-bold text-xl">{pkg.name}</h3>
                <p className="text-white/40 text-sm">{pkg.vehicles}</p>
              </div>
              <div className="text-white text-4xl font-black mb-5">{pkg.price}</div>
              <ul className="space-y-2 mb-6">
                {pkg.includes.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-white/60 text-sm">
                    <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/booking?service=ceramic-coating&package=${pkg.name.toLowerCase().replace(" ", "-")}`}
                className="btn-primary w-full justify-center text-sm py-3"
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
