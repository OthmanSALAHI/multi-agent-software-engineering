import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(date: Date = new Date()): string {
  return date.toLocaleTimeString("en-US", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: "bg-accent-success",
    idle: "bg-text-secondary",
    completed: "bg-accent-primary",
    error: "bg-accent-error",
    "in-progress": "bg-accent-warning",
    pending: "bg-background-card",
  };
  return colors[status] || "bg-text-secondary";
}

export function getStatusGlow(status: string): string {
  const glows: Record<string, string> = {
    active: "shadow-[0_0_8px_rgba(34,197,94,0.6)]",
    completed: "shadow-[0_0_8px_rgba(99,102,241,0.6)]",
    error: "shadow-[0_0_8px_rgba(239,68,68,0.6)]",
    "in-progress": "shadow-[0_0_8px_rgba(245,158,11,0.6)]",
  };
  return glows[status] || "";
}