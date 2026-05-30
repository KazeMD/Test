"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar, Car, FileText, Star, Clock, MapPin, ChevronRight,
  Download, Bell, Settings, LogOut, CheckCircle, Truck, Wrench, Home
} from "lucide-react";

const mockAppointments = [
  {
    id: "APT-001",
    service: "Full Detail + Ceramic Coating",
    vehicle: "2022 BMW M4 — Blue",
    date: "2026-06-05",
    time: "9:00 AM",
    status: "scheduled",
    technician: "Marcus J.",
    address: "123 Home St, City, State",
    deposit: 350,
    total: 1399,
    notes: "Park in driveway, access code: 1234",
  },
  {
    id: "APT-002",
    service: "Interior Detail",
    vehicle: "2021 Range Rover — White",
    date: "2026-05-18",
    time: "10:00 AM",
    status: "completed",
    technician: "James T.",
    address: "456 Office Blvd, City, State",
    deposit: 75,
    total: 299,
    notes: "",
  },
  {
    id: "APT-003",
    service: "Paint Correction",
    vehicle: "2020 Porsche 911 — Silver",
    date: "2026-05-28",
    time: "8:00 AM",
    status: "in-progress",
    technician: "Alex R.",
    address: "789 Work Ave, City, State",
    deposit: 175,
    total: 699,
    notes: "",
  },
];

const mockVehicles = [
  {
    id: "VEH-001",
    make: "BMW", model: "M4", year: 2022, color: "Isle of Man Blue",
    vin: "WBS4Y9C02NCH12345", plate: "BMW M4 2022",
    lastService: "2026-05-18", servicesCount: 3,
    nextRecommendation: "Ceramic Boost — Due in 60 days",
  },
  {
    id: "VEH-002",
    make: "Range Rover", model: "Sport", year: 2021, color: "Fuji White",
    vin: "SALWR2RK8MA123456", plate: "RR SPORT",
    lastService: "2026-04-10", servicesCount: 2,
    nextRecommendation: "Full Detail — Due in 30 days",
  },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType; bg: string }> = {
  scheduled: { label: "Scheduled", color: "text-sky-400", icon: Calendar, bg: "bg-sky-500/10" },
  "technician-en-route": { label: "Technician En Route", color: "text-yellow-400", icon: Truck, bg: "bg-yellow-500/10" },
  arrived: { label: "Arrived", color: "text-orange-400", icon: MapPin, bg: "bg-orange-500/10" },
  "in-progress": { label: "In Progress", color: "text-purple-400", icon: Wrench, bg: "bg-purple-500/10" },
  completed: { label: "Completed", color: "text-emerald-400", icon: CheckCircle, bg: "bg-emerald-500/10" },
};

const tabs = [
  { id: "appointments", label: "Appointments", icon: Calendar },
  { id: "vehicles", label: "My Vehicles", icon: Car },
  { id: "invoices", label: "Invoices", icon: FileText },
  { id: "reviews", label: "Leave Review", icon: Star },
];

export default function PortalPage() {
  const [activeTab, setActiveTab] = useState("appointments");

  return (
    <div className="min-h-screen bg-black pt-24">
      <div className="container-luxury py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">My Account</h1>
            <p className="text-white/50">Welcome back, John Smith</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-sky-400" />
            </button>
            <button className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Services", value: "5", icon: CheckCircle, color: "text-emerald-400" },
            { label: "Vehicles on File", value: "2", icon: Car, color: "text-sky-400" },
            { label: "Total Spent", value: "$2,847", icon: FileText, color: "text-purple-400" },
            { label: "Member Since", value: "2024", icon: Star, color: "text-yellow-400" },
          ].map((stat) => (
            <div key={stat.label} className="card-luxury flex items-center gap-3 py-4">
              <div className={`w-10 h-10 rounded-xl glass flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-xl">{stat.value}</p>
                <p className="text-white/40 text-xs">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-sky-500 text-white shadow-lg shadow-sky-500/20"
                  : "glass text-white/60 hover:text-white"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "appointments" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            {mockAppointments.map((appt) => {
              const status = statusConfig[appt.status];
              const StatusIcon = status.icon;
              return (
                <div key={appt.id} className="card-luxury">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-white/40 text-xs font-mono">{appt.id}</span>
                        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </div>
                      </div>
                      <h3 className="text-white font-bold text-lg mb-1">{appt.service}</h3>
                      <p className="text-white/60 text-sm mb-3">{appt.vehicle}</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
                        <div className="flex items-center gap-2 text-white/50">
                          <Calendar className="w-3.5 h-3.5 text-sky-400" />
                          {new Date(appt.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </div>
                        <div className="flex items-center gap-2 text-white/50">
                          <Clock className="w-3.5 h-3.5 text-sky-400" />
                          {appt.time}
                        </div>
                        <div className="flex items-center gap-2 text-white/50">
                          <MapPin className="w-3.5 h-3.5 text-sky-400" />
                          {appt.address.split(",")[0]}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <div className="text-right">
                        <p className="text-white/40 text-xs">Total</p>
                        <p className="text-white font-bold text-xl">${appt.total}</p>
                      </div>
                      <div className="flex gap-2">
                        {appt.status === "completed" && (
                          <button className="flex items-center gap-1.5 px-3 py-2 glass rounded-lg text-xs text-white/60 hover:text-white transition-colors">
                            <Download className="w-3 h-3" />
                            Receipt
                          </button>
                        )}
                        <button className="flex items-center gap-1.5 px-3 py-2 glass rounded-lg text-xs text-sky-400 hover:text-sky-300 transition-colors">
                          Details
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Live tracking for in-progress */}
                  {appt.status === "in-progress" && (
                    <div className="mt-4 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
                        <span className="text-purple-400 text-sm font-medium">Live Status Update</span>
                      </div>
                      <div className="flex items-center gap-3">
                        {["Scheduled", "En Route", "Arrived", "In Progress", "Completed"].map((s, i) => {
                          const isActive = i <= 3;
                          const isCurrent = i === 3;
                          return (
                            <div key={s} className="flex items-center gap-2">
                              <div className="flex flex-col items-center">
                                <div className={`w-3 h-3 rounded-full ${isCurrent ? "bg-purple-400 animate-pulse" : isActive ? "bg-sky-500" : "bg-white/10"}`} />
                                <span className={`text-[10px] mt-1 ${isCurrent ? "text-purple-400" : isActive ? "text-white/60" : "text-white/20"}`}>
                                  {s}
                                </span>
                              </div>
                              {i < 4 && <div className={`w-8 h-px ${i < 3 ? "bg-sky-500" : "bg-white/10"} mt-[-12px]`} />}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>
        )}

        {activeTab === "vehicles" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {mockVehicles.map((v) => (
              <div key={v.id} className="card-luxury">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                    <Car className="w-7 h-7 text-sky-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl">
                      {v.year} {v.make} {v.model}
                    </h3>
                    <p className="text-white/50 text-sm">{v.color}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                  <div>
                    <p className="text-white/30 text-xs">VIN</p>
                    <p className="text-white/70 font-mono text-xs">{v.vin}</p>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs">Plate</p>
                    <p className="text-white/70">{v.plate}</p>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs">Last Service</p>
                    <p className="text-white/70">{v.lastService}</p>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs">Total Services</p>
                    <p className="text-white/70">{v.servicesCount}</p>
                  </div>
                </div>

                <div className="glass-blue rounded-xl p-3 mb-4">
                  <p className="text-sky-400 text-xs font-medium mb-1">Recommendation</p>
                  <p className="text-white/70 text-sm">{v.nextRecommendation}</p>
                </div>

                <a href={`/booking?vehicle=${v.id}`} className="btn-primary w-full justify-center text-sm py-3">
                  Book Service for This Vehicle
                </a>
              </div>
            ))}

            <div className="card-luxury flex flex-col items-center justify-center py-12 border-dashed opacity-50 hover:opacity-100 cursor-pointer transition-opacity">
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center mb-3">
                <Car className="w-6 h-6 text-white/40" />
              </div>
              <p className="text-white/60 font-medium">Add Vehicle</p>
              <p className="text-white/30 text-sm">Track your vehicle's service history</p>
            </div>
          </motion.div>
        )}

        {activeTab === "invoices" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            {mockAppointments.filter((a) => a.status === "completed").map((appt) => (
              <div key={appt.id} className="card-luxury flex items-center justify-between">
                <div>
                  <p className="text-white font-semibold">{appt.service}</p>
                  <p className="text-white/50 text-sm">{appt.date} · {appt.vehicle}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-white font-bold">${appt.total}</p>
                    <p className="text-emerald-400 text-xs">Paid</p>
                  </div>
                  <button className="glass rounded-xl px-4 py-2 text-sm text-white/60 hover:text-white flex items-center gap-2 transition-colors">
                    <Download className="w-4 h-4" />
                    PDF
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {activeTab === "reviews" && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-xl mx-auto"
          >
            <div className="card-luxury text-center">
              <h2 className="text-white font-bold text-2xl mb-2">Leave a Review</h2>
              <p className="text-white/50 text-sm mb-6">Your feedback helps us improve and helps others discover our services</p>

              <div className="flex justify-center gap-2 mb-6">
                {[1, 2, 3, 4, 5].map((r) => (
                  <button key={r} className="text-yellow-400 hover:scale-125 transition-transform">
                    <Star className="w-8 h-8 fill-yellow-400" />
                  </button>
                ))}
              </div>

              <textarea
                rows={4}
                placeholder="Tell us about your experience..."
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-sky-500/50 transition-colors resize-none mb-4"
              />

              <button className="btn-primary w-full justify-center">
                Submit Review
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
