"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DollarSign, Calendar, Users, TrendingUp, Car, Clock,
  CheckCircle, AlertCircle, BarChart3, Plus, Search, Filter,
  MoreVertical, ArrowUp, ArrowDown
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from "recharts";

const revenueData = [
  { month: "Jan", revenue: 8200, appointments: 28 },
  { month: "Feb", revenue: 9100, appointments: 31 },
  { month: "Mar", revenue: 11400, appointments: 38 },
  { month: "Apr", revenue: 10800, appointments: 36 },
  { month: "May", revenue: 14200, appointments: 47 },
  { month: "Jun", revenue: 16500, appointments: 55 },
];

const serviceData = [
  { name: "Full Detail", value: 35, color: "#0ea5e9" },
  { name: "Ceramic Coating", value: 22, color: "#8b5cf6" },
  { name: "Paint Correction", value: 18, color: "#f59e0b" },
  { name: "Interior Detail", value: 15, color: "#10b981" },
  { name: "Exterior Wash", value: 10, color: "#ef4444" },
];

const todayJobs = [
  { id: "APT-044", customer: "James R.", service: "Ceramic Coating", vehicle: "2022 Porsche 911", time: "8:00 AM", status: "in-progress", technician: "Marcus J.", deposit: 450 },
  { id: "APT-045", customer: "Sarah M.", service: "Full Detail", vehicle: "2021 Range Rover", time: "10:00 AM", status: "scheduled", technician: "Alex T.", deposit: 125 },
  { id: "APT-046", customer: "David K.", service: "Paint Correction", vehicle: "2020 BMW M4", time: "1:00 PM", status: "scheduled", technician: "James W.", deposit: 200 },
  { id: "APT-047", customer: "Lisa P.", service: "Interior Detail", vehicle: "2023 Tesla Model X", time: "3:00 PM", status: "completed", technician: "Marcus J.", deposit: 75 },
];

const statusColors: Record<string, string> = {
  scheduled: "text-sky-400 bg-sky-500/10",
  "in-progress": "text-purple-400 bg-purple-500/10",
  completed: "text-emerald-400 bg-emerald-500/10",
};

const widgets = [
  { label: "Today's Revenue", value: "$3,240", change: "+12%", up: true, icon: DollarSign, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { label: "Today's Jobs", value: "8", change: "+2", up: true, icon: Calendar, color: "text-sky-400", bg: "bg-sky-500/10" },
  { label: "Monthly Revenue", value: "$14,200", change: "+18%", up: true, icon: TrendingUp, color: "text-purple-400", bg: "bg-purple-500/10" },
  { label: "Pending Payments", value: "$1,890", change: "-5%", up: false, icon: AlertCircle, color: "text-yellow-400", bg: "bg-yellow-500/10" },
  { label: "New Customers", value: "12", change: "+8", up: true, icon: Users, color: "text-pink-400", bg: "bg-pink-500/10" },
  { label: "Active Jobs", value: "3", change: "0", up: true, icon: Car, color: "text-orange-400", bg: "bg-orange-500/10" },
  { label: "Completed Today", value: "4", change: "+1", up: true, icon: CheckCircle, color: "text-teal-400", bg: "bg-teal-500/10" },
  { label: "Avg Job Duration", value: "4.2h", change: "-0.3h", up: true, icon: Clock, color: "text-slate-400", bg: "bg-slate-500/10" },
];

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "appointments", label: "Appointments" },
  { id: "customers", label: "Customers" },
  { id: "revenue", label: "Revenue" },
  { id: "employees", label: "Employees" },
  { id: "inventory", label: "Inventory" },
];

export default function DashboardPage() {
  const [activeNav, setActiveNav] = useState("overview");

  return (
    <div className="min-h-screen bg-black pt-24">
      <div className="container-luxury py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Admin Dashboard</h1>
            <p className="text-white/50 text-sm">
              {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                placeholder="Search customers, jobs..."
                className="bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-sky-500/50 w-64"
              />
            </div>
            <button className="btn-primary px-4 py-2.5 text-sm">
              <Plus className="w-4 h-4" />
              New Booking
            </button>
          </div>
        </div>

        {/* Sub-nav */}
        <div className="flex gap-1 mb-8 overflow-x-auto pb-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeNav === item.id
                  ? "bg-sky-500 text-white"
                  : "text-white/50 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* KPI Widgets */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {widgets.map((w, i) => (
            <motion.div
              key={w.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card-luxury"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${w.bg} flex items-center justify-center ${w.color}`}>
                  <w.icon className="w-5 h-5" />
                </div>
                <div className={`flex items-center gap-1 text-xs font-medium ${w.up ? "text-emerald-400" : "text-red-400"}`}>
                  {w.up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                  {w.change}
                </div>
              </div>
              <div className="text-2xl font-bold text-white mb-1">{w.value}</div>
              <div className="text-white/40 text-xs">{w.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 card-luxury">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white font-bold text-lg">Revenue & Appointments</h2>
              <div className="flex gap-2">
                {["1M", "3M", "6M", "1Y"].map((p) => (
                  <button key={p} className="text-xs text-white/40 hover:text-white px-2 py-1 glass rounded">
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff" }}
                  formatter={(value: number, name: string) => [name === "revenue" ? `$${value.toLocaleString()}` : value, name === "revenue" ? "Revenue" : "Appointments"]}
                />
                <Area type="monotone" dataKey="revenue" stroke="#0ea5e9" strokeWidth={2} fill="url(#revenueGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Service Breakdown */}
          <div className="card-luxury">
            <h2 className="text-white font-bold text-lg mb-6">Service Popularity</h2>
            <div className="flex justify-center mb-4">
              <PieChart width={180} height={180}>
                <Pie data={serviceData} cx={90} cy={90} innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </div>
            <div className="space-y-2">
              {serviceData.map((s) => (
                <div key={s.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="text-white/60">{s.name}</span>
                  </div>
                  <span className="text-white font-medium">{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Jobs Table */}
        <div className="card-luxury">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white font-bold text-lg">Today's Schedule</h2>
            <div className="flex gap-2">
              <button className="glass px-3 py-1.5 rounded-lg text-white/60 hover:text-white text-sm flex items-center gap-1.5 transition-colors">
                <Filter className="w-3.5 h-3.5" />
                Filter
              </button>
              <button className="btn-primary px-3 py-1.5 text-sm">
                <Plus className="w-3.5 h-3.5" />
                Add Job
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/5">
                  {["ID", "Customer", "Service", "Vehicle", "Time", "Technician", "Status", "Deposit", ""].map((h) => (
                    <th key={h} className="text-left text-xs font-medium text-white/30 uppercase tracking-wide pb-3 pr-4">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {todayJobs.map((job) => (
                  <tr key={job.id} className="group hover:bg-white/2 transition-colors">
                    <td className="py-4 pr-4 text-white/40 text-xs font-mono">{job.id}</td>
                    <td className="py-4 pr-4 text-white text-sm font-medium">{job.customer}</td>
                    <td className="py-4 pr-4 text-white/70 text-sm">{job.service}</td>
                    <td className="py-4 pr-4 text-white/60 text-xs">{job.vehicle}</td>
                    <td className="py-4 pr-4 text-white/60 text-sm">{job.time}</td>
                    <td className="py-4 pr-4 text-white/60 text-sm">{job.technician}</td>
                    <td className="py-4 pr-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${statusColors[job.status]}`}>
                        {job.status.replace("-", " ")}
                      </span>
                    </td>
                    <td className="py-4 pr-4 text-sky-400 text-sm font-medium">${job.deposit}</td>
                    <td className="py-4">
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity text-white/40 hover:text-white">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
