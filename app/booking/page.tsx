"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car, Calendar, Clock, CreditCard, Check, ChevronRight,
  ChevronLeft, Plus, Minus, Star, Shield, Zap
} from "lucide-react";

const services = [
  { id: "exterior-wash", name: "Basic Exterior Wash", duration: 60, basePrice: 69 },
  { id: "interior-detail", name: "Interior Detail", duration: 180, basePrice: 199 },
  { id: "full-detail", name: "Full Detail", duration: 360, basePrice: 349, popular: true },
  { id: "paint-correction", name: "Paint Correction", duration: 480, basePrice: 549 },
  { id: "ceramic-coating", name: "Ceramic Coating", duration: 720, basePrice: 999 },
  { id: "engine-bay", name: "Engine Bay Cleaning", duration: 90, basePrice: 99 },
  { id: "headlight-restoration", name: "Headlight Restoration", duration: 90, basePrice: 79 },
  { id: "rv-detailing", name: "RV Detailing", duration: 360, basePrice: 699 },
  { id: "boat-detailing", name: "Boat Detailing", duration: 300, basePrice: 499 },
];

const vehicleTypes = [
  { id: "coupe", name: "Coupe", icon: "🚗", multiplier: 0.9 },
  { id: "sedan", name: "Sedan", icon: "🚙", multiplier: 1.0 },
  { id: "suv", name: "SUV", icon: "🚐", multiplier: 1.2 },
  { id: "truck", name: "Truck", icon: "🛻", multiplier: 1.3 },
  { id: "van", name: "Van", icon: "🚐", multiplier: 1.4 },
  { id: "rv", name: "RV", icon: "🏕️", multiplier: 2.0 },
  { id: "boat", name: "Boat", icon: "⛵", multiplier: 1.8 },
];

const addons = [
  { id: "pet-hair", name: "Pet Hair Removal", price: 50 },
  { id: "ozone", name: "Ozone Odor Treatment", price: 75 },
  { id: "paint-sealant", name: "Paint Sealant", price: 99 },
  { id: "wheel-ceramic", name: "Wheel Ceramic Coating", price: 199 },
  { id: "headlights", name: "Headlight Restoration", price: 79 },
  { id: "engine-bay", name: "Engine Bay Detail", price: 99 },
  { id: "rain-x", name: "Rain-X Glass Treatment", price: 39 },
  { id: "leather-pro", name: "Premium Leather Protection", price: 69 },
];

const timeSlots = [
  "8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
];

const steps = [
  { number: 1, label: "Service", icon: Zap },
  { number: 2, label: "Vehicle", icon: Car },
  { number: 3, label: "Add-ons", icon: Plus },
  { number: 4, label: "Schedule", icon: Calendar },
  { number: 5, label: "Payment", icon: CreditCard },
  { number: 6, label: "Confirm", icon: Check },
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [customerInfo, setCustomerInfo] = useState({
    name: "", email: "", phone: "", address: "", notes: ""
  });

  const service = services.find((s) => s.id === selectedService);
  const vehicle = vehicleTypes.find((v) => v.id === selectedVehicle);
  const basePrice = service ? Math.round(service.basePrice * (vehicle?.multiplier ?? 1)) : 0;
  const addonTotal = selectedAddons.reduce((sum, id) => {
    const addon = addons.find((a) => a.id === id);
    return sum + (addon?.price ?? 0);
  }, 0);
  const subtotal = basePrice + addonTotal;
  const deposit = Math.round(subtotal * 0.25);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const generateDateOptions = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      if (d.getDay() !== 0) {
        dates.push({
          value: d.toISOString().split("T")[0],
          label: d.toLocaleDateString("en-US", {
            weekday: "short", month: "short", day: "numeric"
          }),
          day: d.getDay(),
        });
      }
    }
    return dates.slice(0, 21);
  };

  const dateOptions = generateDateOptions();

  const canProceed = () => {
    if (step === 1) return !!selectedService;
    if (step === 2) return !!selectedVehicle;
    if (step === 3) return true;
    if (step === 4) return !!selectedDate && !!selectedTime;
    if (step === 5) return customerInfo.name && customerInfo.email && customerInfo.phone;
    return true;
  };

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Header */}
      <div className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#060c14] to-black" />
        <div className="container-luxury relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Book Your <span className="text-gradient-blue">Appointment</span>
          </h1>
          <p className="text-white/50">Complete your booking in 6 easy steps</p>
        </div>
      </div>

      <div className="container-luxury pb-20">
        {/* Step indicator */}
        <div className="flex items-center justify-center gap-0 mb-12 overflow-x-auto pb-2">
          {steps.map((s, i) => (
            <div key={s.number} className="flex items-center">
              <button
                onClick={() => step > s.number && setStep(s.number)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                  step === s.number
                    ? "bg-sky-500 text-white"
                    : step > s.number
                    ? "text-sky-400 cursor-pointer hover:bg-sky-500/10"
                    : "text-white/30 cursor-default"
                }`}
              >
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border ${
                  step === s.number
                    ? "bg-white text-sky-500 border-white"
                    : step > s.number
                    ? "bg-sky-500 text-white border-sky-500"
                    : "border-white/20 text-white/30"
                }`}>
                  {step > s.number ? <Check className="w-3 h-3" /> : s.number}
                </div>
                <span className="text-xs font-medium hidden sm:block">{s.label}</span>
              </button>
              {i < steps.length - 1 && (
                <div className={`w-8 h-px mx-1 ${step > s.number ? "bg-sky-500" : "bg-white/10"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Main form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Service Selection */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass rounded-2xl p-6"
                >
                  <h2 className="text-white font-bold text-2xl mb-6">Select Your Service</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {services.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedService(s.id)}
                        className={`relative text-left p-4 rounded-xl border transition-all duration-200 ${
                          selectedService === s.id
                            ? "border-sky-500 bg-sky-500/10"
                            : "border-white/10 hover:border-sky-500/30 hover:bg-white/2"
                        }`}
                      >
                        {s.popular && (
                          <span className="absolute top-2 right-2 bg-sky-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                            POPULAR
                          </span>
                        )}
                        <div className="font-semibold text-white text-sm mb-1">{s.name}</div>
                        <div className="flex items-center gap-3 text-xs text-white/40">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {s.duration >= 60 ? `${s.duration / 60}h` : `${s.duration}m`}
                          </span>
                          <span className="flex items-center gap-1">
                            From ${s.basePrice}
                          </span>
                        </div>
                        {selectedService === s.id && (
                          <div className="absolute top-3 right-3">
                            <div className="w-5 h-5 rounded-full bg-sky-500 flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 2: Vehicle */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass rounded-2xl p-6"
                >
                  <h2 className="text-white font-bold text-2xl mb-2">Select Vehicle Type</h2>
                  <p className="text-white/40 text-sm mb-6">Pricing adjusts automatically based on vehicle size</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {vehicleTypes.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setSelectedVehicle(v.id)}
                        className={`p-4 rounded-xl border text-center transition-all duration-200 ${
                          selectedVehicle === v.id
                            ? "border-sky-500 bg-sky-500/10"
                            : "border-white/10 hover:border-sky-500/30"
                        }`}
                      >
                        <div className="text-3xl mb-2">{v.icon}</div>
                        <div className="text-white text-sm font-medium">{v.name}</div>
                        {service && (
                          <div className="text-sky-400 text-xs mt-1">
                            ${Math.round(service.basePrice * v.multiplier)}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Add-ons */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass rounded-2xl p-6"
                >
                  <h2 className="text-white font-bold text-2xl mb-2">Optional Add-Ons</h2>
                  <p className="text-white/40 text-sm mb-6">Enhance your service with premium add-ons</p>
                  <div className="space-y-3">
                    {addons.map((addon) => (
                      <button
                        key={addon.id}
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                          selectedAddons.includes(addon.id)
                            ? "border-sky-500 bg-sky-500/10"
                            : "border-white/10 hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${
                            selectedAddons.includes(addon.id)
                              ? "bg-sky-500 border-sky-500"
                              : "border-white/30"
                          }`}>
                            {selectedAddons.includes(addon.id) && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className="text-white text-sm font-medium">{addon.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sky-400 text-sm font-bold">+${addon.price}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Step 4: Schedule */}
              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass rounded-2xl p-6"
                >
                  <h2 className="text-white font-bold text-2xl mb-6">Choose Date & Time</h2>
                  <div className="mb-6">
                    <p className="text-white/60 text-sm mb-3">Select a Date</p>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {dateOptions.map((date) => (
                        <button
                          key={date.value}
                          onClick={() => setSelectedDate(date.value)}
                          className={`p-3 rounded-xl border text-center transition-all text-xs ${
                            selectedDate === date.value
                              ? "border-sky-500 bg-sky-500/20 text-sky-300"
                              : "border-white/10 text-white/60 hover:border-white/30"
                          }`}
                        >
                          {date.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm mb-3">Select a Time</p>
                    <div className="grid grid-cols-3 gap-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={`p-3 rounded-xl border text-center transition-all text-sm ${
                            selectedTime === time
                              ? "border-sky-500 bg-sky-500/20 text-sky-300"
                              : "border-white/10 text-white/60 hover:border-white/30"
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 5: Customer Info & Payment */}
              {step === 5 && (
                <motion.div
                  key="step5"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass rounded-2xl p-6"
                >
                  <h2 className="text-white font-bold text-2xl mb-6">Your Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    {[
                      { key: "name", label: "Full Name", type: "text", placeholder: "John Smith", full: false },
                      { key: "email", label: "Email Address", type: "email", placeholder: "john@example.com", full: false },
                      { key: "phone", label: "Phone Number", type: "tel", placeholder: "(555) 000-0000", full: false },
                      { key: "address", label: "Service Address", type: "text", placeholder: "123 Main St, City, State", full: true },
                    ].map((field) => (
                      <div key={field.key} className={field.full ? "sm:col-span-2" : ""}>
                        <label className="text-white/60 text-sm mb-1.5 block">{field.label}</label>
                        <input
                          type={field.type}
                          placeholder={field.placeholder}
                          value={customerInfo[field.key as keyof typeof customerInfo]}
                          onChange={(e) =>
                            setCustomerInfo((prev) => ({ ...prev, [field.key]: e.target.value }))
                          }
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-sky-500/50 transition-colors"
                        />
                      </div>
                    ))}
                    <div className="sm:col-span-2">
                      <label className="text-white/60 text-sm mb-1.5 block">Special Notes (Optional)</label>
                      <textarea
                        rows={3}
                        placeholder="Any special requests or notes for your technician..."
                        value={customerInfo.notes}
                        onChange={(e) =>
                          setCustomerInfo((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-sky-500/50 transition-colors resize-none"
                      />
                    </div>
                  </div>

                  {/* Deposit info */}
                  <div className="glass-blue rounded-xl p-4 mb-4">
                    <div className="flex items-start gap-3">
                      <CreditCard className="w-5 h-5 text-sky-400 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-white font-semibold text-sm mb-1">
                          25% Deposit Required — ${deposit}
                        </p>
                        <p className="text-white/50 text-xs">
                          A refundable deposit is required to secure your appointment. The remaining balance (${subtotal - deposit}) is due at completion.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 glass rounded-xl">
                    <Shield className="w-4 h-4 text-sky-400 shrink-0" />
                    <p className="text-white/40 text-xs">
                      Payment secured by Stripe. Your card information is never stored on our servers.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Step 6: Confirmation */}
              {step === 6 && (
                <motion.div
                  key="step6"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass rounded-2xl p-8 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-sky-500/10 border border-sky-500/30 flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-sky-400" />
                  </div>
                  <h2 className="text-white font-bold text-3xl mb-3">Booking Confirmed!</h2>
                  <p className="text-white/60 mb-6">
                    We've sent a confirmation email and SMS. Your appointment is confirmed for{" "}
                    <span className="text-sky-400">{selectedDate}</span> at{" "}
                    <span className="text-sky-400">{selectedTime}</span>.
                  </p>
                  <div className="flex items-center gap-1 justify-center mb-8">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <a href="/portal" className="btn-primary justify-center">
                      View My Appointment
                    </a>
                    <a href="/" className="btn-outline justify-center">
                      Return Home
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            {step < 6 && (
              <div className="flex items-center justify-between mt-6">
                <button
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  disabled={step === 1}
                  className="btn-outline px-6 py-3 disabled:opacity-30 flex items-center gap-2"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
                <button
                  onClick={() => canProceed() && setStep((s) => s + 1)}
                  disabled={!canProceed()}
                  className="btn-primary px-8 py-3 disabled:opacity-40 flex items-center gap-2"
                >
                  {step === 5 ? "Pay Deposit & Confirm" : "Continue"}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="glass rounded-2xl p-6 sticky top-28">
              <h3 className="text-white font-bold text-lg mb-4">Order Summary</h3>

              {selectedService && (
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/60">{service?.name}</span>
                    <span className="text-white">${basePrice}</span>
                  </div>
                  {selectedAddons.map((id) => {
                    const addon = addons.find((a) => a.id === id);
                    return addon ? (
                      <div key={id} className="flex justify-between text-sm">
                        <span className="text-white/60">+ {addon.name}</span>
                        <span className="text-white">+${addon.price}</span>
                      </div>
                    ) : null;
                  })}
                </div>
              )}

              {selectedVehicle && (
                <div className="text-xs text-white/40 mb-4">
                  Vehicle: {vehicleTypes.find((v) => v.id === selectedVehicle)?.name}
                </div>
              )}

              {selectedDate && selectedTime && (
                <div className="glass rounded-xl p-3 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-white/60 mb-1">
                    <Calendar className="w-3 h-3" />
                    {selectedDate}
                  </div>
                  <div className="flex items-center gap-2 text-white/60">
                    <Clock className="w-3 h-3" />
                    {selectedTime}
                  </div>
                </div>
              )}

              <div className="border-t border-white/10 pt-4 mt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-white/60 text-sm">Subtotal</span>
                  <span className="text-white font-semibold">${subtotal}</span>
                </div>
                <div className="flex justify-between mb-4">
                  <span className="text-sky-400 text-sm">Deposit (25%)</span>
                  <span className="text-sky-400 font-semibold">${deposit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60 text-sm">Balance Due at Service</span>
                  <span className="text-white font-bold">${subtotal - deposit}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-white/40 text-xs">
                  <Shield className="w-3 h-3 text-sky-400" />
                  Satisfaction Guaranteed
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
