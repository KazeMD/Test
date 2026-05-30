"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Clock, CheckCircle, Camera, ClipboardList, Car,
  Play, Square, Navigation, ChevronRight, DollarSign, Calendar,
  Upload, Star, Phone, AlertCircle, User
} from "lucide-react";

const assignments = [
  {
    id: "APT-044",
    customer: "James R.",
    phone: "(555) 123-4567",
    service: "Ceramic Coating",
    vehicle: "2022 Porsche 911 GT3 — Shark Blue",
    vin: "WP0AB2A96NS230234",
    address: "2847 Maple Drive, City, State 12345",
    time: "8:00 AM",
    status: "in-progress",
    deposit: 450,
    total: 1799,
    depositPaid: true,
    notes: "Customer wants extra attention on hood. Has a garage, park inside. Gate code: 2847.",
    checklist: [
      { id: 1, label: "Pre-inspection walk-around", done: true },
      { id: 2, label: "Wash & decontaminate", done: true },
      { id: 3, label: "Clay bar treatment", done: true },
      { id: 4, label: "Paint correction (1-stage)", done: false },
      { id: 5, label: "IPA wipe-down", done: false },
      { id: 6, label: "Ceramic coating application", done: false },
      { id: 7, label: "Curing inspection", done: false },
      { id: 8, label: "Final quality check", done: false },
      { id: 9, label: "Before & after photos", done: false },
      { id: 10, label: "Customer walkthrough", done: false },
    ],
  },
  {
    id: "APT-045",
    customer: "Sarah M.",
    phone: "(555) 987-6543",
    service: "Full Detail",
    vehicle: "2021 Range Rover Sport — Fuji White",
    vin: "SALWR2RK8MA234567",
    address: "1234 Oak Avenue, City, State 12345",
    time: "2:00 PM",
    status: "scheduled",
    deposit: 125,
    total: 499,
    depositPaid: true,
    notes: "SUV seats need extra attention — coffee stain on passenger seat.",
    checklist: [
      { id: 1, label: "Pre-inspection walk-around", done: false },
      { id: 2, label: "Interior vacuum", done: false },
      { id: 3, label: "Steam cleaning", done: false },
      { id: 4, label: "Leather treatment", done: false },
      { id: 5, label: "Stain treatment", done: false },
      { id: 6, label: "Glass cleaning", done: false },
      { id: 7, label: "Exterior hand wash", done: false },
      { id: 8, label: "Wheel & tire detail", done: false },
      { id: 9, label: "Final quality check", done: false },
      { id: 10, label: "Customer walkthrough", done: false },
    ],
  },
];

const statusColors: Record<string, { text: string; bg: string; label: string }> = {
  scheduled: { text: "text-sky-400", bg: "bg-sky-500/10", label: "Scheduled" },
  "en-route": { text: "text-yellow-400", bg: "bg-yellow-500/10", label: "En Route" },
  arrived: { text: "text-orange-400", bg: "bg-orange-500/10", label: "Arrived" },
  "in-progress": { text: "text-purple-400", bg: "bg-purple-500/10", label: "In Progress" },
  completed: { text: "text-emerald-400", bg: "bg-emerald-500/10", label: "Completed" },
};

export default function EmployeePage() {
  const [clockedIn, setClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<string | null>(assignments[0].id);
  const [jobStatuses, setJobStatuses] = useState<Record<string, string>>({
    "APT-044": "in-progress",
    "APT-045": "scheduled",
  });
  const [checklists, setChecklists] = useState<Record<string, typeof assignments[0]["checklist"]>>({
    "APT-044": assignments[0].checklist,
    "APT-045": assignments[1].checklist,
  });
  const [activeJobTab, setActiveJobTab] = useState<"details" | "checklist" | "photos">("details");

  const job = assignments.find((a) => a.id === selectedJob);
  const currentStatus = selectedJob ? jobStatuses[selectedJob] : null;

  const handleClockIn = () => {
    setClockedIn(true);
    setClockInTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
  };

  const toggleChecklistItem = (jobId: string, itemId: number) => {
    setChecklists((prev) => ({
      ...prev,
      [jobId]: prev[jobId].map((item) =>
        item.id === itemId ? { ...item, done: !item.done } : item
      ),
    }));
  };

  const statusFlow = ["scheduled", "en-route", "arrived", "in-progress", "completed"];
  const advanceStatus = (jobId: string) => {
    const current = jobStatuses[jobId];
    const idx = statusFlow.indexOf(current);
    if (idx < statusFlow.length - 1) {
      setJobStatuses((prev) => ({ ...prev, [jobId]: statusFlow[idx + 1] }));
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24">
      <div className="container-luxury py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Technician Portal</h1>
            <p className="text-white/50">Welcome back, Marcus Johnson</p>
          </div>
          {/* Clock in/out */}
          <div className="flex flex-col items-end gap-2">
            {clockedIn ? (
              <div className="text-right">
                <div className="flex items-center gap-2 text-emerald-400 text-sm mb-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Clocked In at {clockInTime}
                </div>
                <button
                  onClick={() => setClockedIn(false)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm hover:bg-red-500/20 transition-colors"
                >
                  <Square className="w-4 h-4 fill-red-400" />
                  Clock Out
                </button>
              </div>
            ) : (
              <button
                onClick={handleClockIn}
                className="flex items-center gap-2 px-5 py-3 bg-sky-500 text-white rounded-xl font-semibold hover:bg-sky-400 transition-colors"
              >
                <Play className="w-4 h-4 fill-white" />
                Clock In
              </button>
            )}
          </div>
        </div>

        {/* Today's stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Today's Jobs", value: "2", icon: Calendar, color: "text-sky-400" },
            { label: "Hours Today", value: clockedIn ? "2.5h" : "0h", icon: Clock, color: "text-purple-400" },
            { label: "Completed", value: "1", icon: CheckCircle, color: "text-emerald-400" },
            { label: "Today's Earnings", value: "$185", icon: DollarSign, color: "text-yellow-400" },
          ].map((s) => (
            <div key={s.label} className="card-luxury flex items-center gap-3 py-4">
              <div className={`w-10 h-10 rounded-xl glass flex items-center justify-center ${s.color}`}>
                <s.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-white font-bold text-xl">{s.value}</p>
                <p className="text-white/40 text-xs">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Job List */}
          <div className="space-y-3">
            <h2 className="text-white font-bold text-lg">Today's Assignments</h2>
            {assignments.map((a) => {
              const status = statusColors[jobStatuses[a.id]];
              const isSelected = selectedJob === a.id;
              return (
                <button
                  key={a.id}
                  onClick={() => setSelectedJob(a.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                    isSelected
                      ? "border-sky-500/50 bg-sky-500/5"
                      : "border-white/10 hover:border-white/20 glass"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-white/40 text-xs font-mono">{a.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${status.bg} ${status.text}`}>
                      {status.label}
                    </span>
                  </div>
                  <p className="text-white font-semibold text-sm">{a.customer}</p>
                  <p className="text-white/50 text-xs mb-2">{a.service}</p>
                  <div className="flex items-center gap-3 text-xs text-white/40">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {a.time}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      ${a.deposit} dep.
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Job Detail */}
          {job && (
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="glass rounded-2xl overflow-hidden"
                >
                  {/* Job Header */}
                  <div className="p-6 border-b border-white/5">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-white/40 text-xs font-mono">{job.id}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[currentStatus!].bg} ${statusColors[currentStatus!].text}`}>
                            {statusColors[currentStatus!].label}
                          </span>
                          {job.depositPaid && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">
                              Deposit Paid
                            </span>
                          )}
                        </div>
                        <h2 className="text-white font-bold text-xl">{job.service}</h2>
                        <p className="text-white/60">{job.vehicle}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white/40 text-xs">Total</p>
                        <p className="text-white font-bold text-2xl">${job.total}</p>
                        <p className="text-sky-400 text-xs">Dep: ${job.deposit}</p>
                      </div>
                    </div>

                    {/* Customer Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                      <div className="glass rounded-xl p-3 flex items-center gap-3">
                        <User className="w-4 h-4 text-sky-400 shrink-0" />
                        <div>
                          <p className="text-white/40 text-xs">Customer</p>
                          <p className="text-white text-sm font-medium">{job.customer}</p>
                        </div>
                      </div>
                      <div className="glass rounded-xl p-3 flex items-center gap-3">
                        <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                        <div>
                          <p className="text-white/40 text-xs">Phone</p>
                          <a href={`tel:${job.phone}`} className="text-sky-400 text-sm">{job.phone}</a>
                        </div>
                      </div>
                      <div className="glass rounded-xl p-3 flex items-center gap-3">
                        <Clock className="w-4 h-4 text-sky-400 shrink-0" />
                        <div>
                          <p className="text-white/40 text-xs">Appointment</p>
                          <p className="text-white text-sm">{job.time}</p>
                        </div>
                      </div>
                    </div>

                    {/* Address + Navigate */}
                    <div className="flex items-center justify-between glass rounded-xl p-3 mb-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-white/40 text-xs">Address</p>
                          <p className="text-white text-sm">{job.address}</p>
                        </div>
                      </div>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(job.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary px-4 py-2 text-xs shrink-0"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        Navigate
                      </a>
                    </div>

                    {/* Notes */}
                    {job.notes && (
                      <div className="flex items-start gap-3 glass-blue rounded-xl p-3">
                        <AlertCircle className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                        <div>
                          <p className="text-sky-400 text-xs font-medium mb-1">Job Notes</p>
                          <p className="text-white/70 text-sm">{job.notes}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Status Controls */}
                  <div className="px-6 py-4 border-b border-white/5">
                    <p className="text-white/40 text-xs mb-3">Update Job Status</p>
                    <div className="flex flex-wrap gap-2">
                      {statusFlow.map((s) => {
                        const isActive = s === currentStatus;
                        const isPast = statusFlow.indexOf(s) < statusFlow.indexOf(currentStatus!);
                        return (
                          <button
                            key={s}
                            onClick={() => setJobStatuses((prev) => ({ ...prev, [job.id]: s }))}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                              isActive
                                ? "bg-sky-500 text-white"
                                : isPast
                                ? "bg-white/5 text-white/30"
                                : "glass text-white/50 hover:text-white"
                            }`}
                          >
                            {s.replace("-", " ")}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-white/5">
                    {(["details", "checklist", "photos"] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveJobTab(tab)}
                        className={`flex-1 py-3 text-sm font-medium capitalize transition-colors ${
                          activeJobTab === tab
                            ? "text-sky-400 border-b-2 border-sky-400"
                            : "text-white/40 hover:text-white"
                        }`}
                      >
                        {tab === "checklist" && <span className="inline-flex items-center gap-1">
                          <ClipboardList className="w-3.5 h-3.5" />
                          {" "}Checklist
                        </span>}
                        {tab === "photos" && <span className="inline-flex items-center gap-1">
                          <Camera className="w-3.5 h-3.5" />
                          {" "}Photos
                        </span>}
                        {tab === "details" && <span className="inline-flex items-center gap-1">
                          <Car className="w-3.5 h-3.5" />
                          {" "}Vehicle
                        </span>}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content */}
                  <div className="p-6">
                    {activeJobTab === "details" && (
                      <div className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            { label: "Make/Model", value: job.vehicle.split(" — ")[0] },
                            { label: "Color", value: job.vehicle.split(" — ")[1] || "N/A" },
                            { label: "VIN", value: job.vin },
                            { label: "Appointment Time", value: job.time },
                          ].map((detail) => (
                            <div key={detail.label} className="glass rounded-xl p-3">
                              <p className="text-white/40 text-xs mb-1">{detail.label}</p>
                              <p className="text-white text-sm font-mono">{detail.value}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeJobTab === "checklist" && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between mb-4">
                          <p className="text-white/60 text-sm">
                            {checklists[job.id].filter((i) => i.done).length} / {checklists[job.id].length} completed
                          </p>
                          <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-sky-500 rounded-full transition-all duration-500"
                              style={{
                                width: `${(checklists[job.id].filter((i) => i.done).length / checklists[job.id].length) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                        {checklists[job.id].map((item) => (
                          <button
                            key={item.id}
                            onClick={() => toggleChecklistItem(job.id, item.id)}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all text-left ${
                              item.done
                                ? "border-emerald-500/30 bg-emerald-500/5"
                                : "border-white/10 hover:border-white/20"
                            }`}
                          >
                            <div className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-all ${
                              item.done ? "bg-emerald-500 border-emerald-500" : "border-white/30"
                            }`}>
                              {item.done && <CheckCircle className="w-3 h-3 text-white" />}
                            </div>
                            <span className={`text-sm ${item.done ? "text-white/40 line-through" : "text-white"}`}>
                              {item.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {activeJobTab === "photos" && (
                      <div>
                        <div className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center mb-4 hover:border-sky-500/30 transition-colors cursor-pointer">
                          <Upload className="w-8 h-8 text-white/30 mx-auto mb-3" />
                          <p className="text-white/60 text-sm mb-1">Upload Photos</p>
                          <p className="text-white/30 text-xs">Before & after photos, damage documentation</p>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                          {[1, 2, 3].map((i) => (
                            <div
                              key={i}
                              className="aspect-square rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20"
                            >
                              <Camera className="w-6 h-6" />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
