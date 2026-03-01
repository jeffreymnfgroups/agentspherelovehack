import { clsx, type ClassValue } from "clsx";
import { formatDistanceToNow } from "date-fns";
import {
  type LucideIcon,
  Megaphone,
  Users,
  TrendingUp,
  Wallet,
  Settings,
} from "lucide-react";
import { twMerge } from "tailwind-merge";
import type { AgentCategory, AgentCostModel, AgentStatus, AgentTier } from "@/lib/types";

const CATEGORY_CONFIG: Record<
  AgentCategory,
  { color: string; bgClass: string; label: string; icon: LucideIcon }
> = {
  Marketing: {
    color: "#4F8EF7",
    bgClass: "bg-blue-500/10",
    label: "Marketing",
    icon: Megaphone,
  },
  Recruitment: {
    color: "#8B5CF6",
    bgClass: "bg-violet-500/10",
    label: "Recruitment",
    icon: Users,
  },
  Sales: {
    color: "#22C55E",
    bgClass: "bg-green-500/10",
    label: "Sales",
    icon: TrendingUp,
  },
  Finance: {
    color: "#EAB308",
    bgClass: "bg-amber-500/10",
    label: "Finance",
    icon: Wallet,
  },
  Operations: {
    color: "#F97316",
    bgClass: "bg-orange-500/10",
    label: "Operations",
    icon: Settings,
  },
};

export function getCategoryConfig(
  category: AgentCategory
): { color: string; bgClass: string; label: string; icon: LucideIcon } {
  return CATEGORY_CONFIG[category];
}

const TIER_CONFIG: Record<
  AgentTier,
  { label: string; colorClass: string; description: string }
> = {
  Elite: {
    label: "Elite",
    colorClass: "text-amber-400",
    description: "Top-tier, enterprise-ready agents",
  },
  Pro: {
    label: "Pro",
    colorClass: "text-blue-400",
    description: "Professional-grade agents",
  },
  Standard: {
    label: "Standard",
    colorClass: "text-slate-300",
    description: "Reliable standard agents",
  },
  Rising: {
    label: "Rising",
    colorClass: "text-emerald-400",
    description: "New and growing agents",
  },
};

export function getTierConfig(
  tier: AgentTier
): { label: string; colorClass: string; description: string } {
  return TIER_CONFIG[tier];
}

export function getScoreConfig(
  score: number
): { color: string; label: string; ringClass: string } {
  if (score >= 95)
    return {
      color: "#22C55E",
      label: "Excellent",
      ringClass: "ring-green-500/50",
    };
  if (score >= 80)
    return {
      color: "#4F8EF7",
      label: "Good",
      ringClass: "ring-blue-500/50",
    };
  if (score >= 60)
    return {
      color: "#EAB308",
      label: "Fair",
      ringClass: "ring-amber-500/50",
    };
  return {
    color: "#EF4444",
    label: "Low",
    ringClass: "ring-red-500/50",
  };
}

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency || "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCostModel(
  model: AgentCostModel,
  rate: number
): string {
  const formatted = formatCurrency(rate, "USD");
  switch (model) {
    case "per-task":
      return `${formatted}/task`;
    case "monthly":
      return `${formatted}/mo`;
    case "per-hour":
      return `${formatted}/hr`;
    default:
      return formatted;
  }
}

export function timeAgo(dateString: string): string {
  return formatDistanceToNow(new Date(dateString), { addSuffix: true });
}

/** Days from today to deadline (can be negative if past). */
export function daysUntil(deadline: string): number {
  const end = new Date(deadline);
  end.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max).trimEnd() + "…";
}

export function generateInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

const STATUS_CONFIG: Record<
  AgentStatus,
  { dot: string; label: string; colorClass: string }
> = {
  active: {
    dot: "bg-green-500",
    label: "Active",
    colorClass: "text-green-400",
  },
  idle: {
    dot: "bg-slate-500",
    label: "Idle",
    colorClass: "text-slate-400",
  },
  hired: {
    dot: "bg-blue-500",
    label: "Hired",
    colorClass: "text-blue-400",
  },
  paused: {
    dot: "bg-amber-500",
    label: "Paused",
    colorClass: "text-amber-400",
  },
};

export function getStatusConfig(
  status: AgentStatus
): { dot: string; label: string; colorClass: string } {
  return STATUS_CONFIG[status];
}

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
