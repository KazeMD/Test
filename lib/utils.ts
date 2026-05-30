import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCents(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function formatDate(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date));
}

export function formatTime(date: Date | string): string {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(date));
}

export function generateAppointmentNumber(): string {
  const prefix = "APT";
  const timestamp = Date.now().toString(36).toUpperCase();
  return `${prefix}-${timestamp}`;
}

export function calculateDepositAmount(totalCents: number, percentage = 25): number {
  return Math.round((totalCents * percentage) / 100);
}

export function getVehicleMultiplier(vehicleType: string): number {
  const multipliers: Record<string, number> = {
    coupe: 0.9,
    sedan: 1.0,
    suv: 1.2,
    truck: 1.3,
    van: 1.4,
    rv: 2.0,
    boat: 1.8,
    motorcycle: 0.7,
    other: 1.0,
  };
  return multipliers[vehicleType] ?? 1.0;
}

export function calculateServicePrice(
  basePriceCents: number,
  vehicleType: string
): number {
  const multiplier = getVehicleMultiplier(vehicleType);
  return Math.round(basePriceCents * multiplier);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}
