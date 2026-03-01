"use client";

import Link from "next/link";
import type { Agent, AgentTier } from "@/lib/types";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";

const TIER_STYLES: Record<AgentTier, { bg: string; text: string }> = {
  Elite: { bg: "#451A03", text: "#EAB308" },
  Pro: { bg: "#1E3A6E", text: "#4F8EF7" },
  Standard: { bg: "#151D35", text: "#94A3B8" },
  Rising: { bg: "#14532D", text: "#22C55E" },
};

function scoreToStrokeColor(score: number): string {
  if (score > 85) return "#22C55E";
  if (score >= 70) return "#4F8EF7";
  if (score >= 50) return "#EAB308";
  return "#EF4444";
}

function PerformanceRingSmall({ score }: { score: number }) {
  const stroke = scoreToStrokeColor(score);
  const r = 20;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative h-12 w-12 shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r={r} fill="none" stroke="#151D35" strokeWidth="4" />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[12px] font-bold leading-none text-[#F8FAFC]">{Math.round(score)}</span>
        <span className="text-[8px] text-[#475569]">score</span>
      </div>
    </div>
  );
}

export function AgentCardCompact({ agent }: { agent: Agent }) {
  const tierStyle = TIER_STYLES[agent.tier];
  const isPro = agent.tier === "Pro" || agent.tier === "Elite";

  return (
    <HoverBorderGradient as="div" containerClassName="min-w-[200px] shrink-0 md:min-w-[220px]">
      <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
        <div className="flex items-start gap-3">
          <img
            src={agent.avatar}
            alt=""
            className="h-12 w-12 rounded-xl border border-[#1E2D4A] bg-[#151D35] object-cover"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-heading text-sm font-semibold text-[#F8FAFC] truncate">{agent.name}</h3>
            {isPro ? (
              <span
                className="mt-0.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium"
                style={{ backgroundColor: tierStyle.bg, color: tierStyle.text }}
              >
                {agent.tier}
              </span>
            ) : (
              <span className="mt-0.5 block text-[10px] text-[#94A3B8]">{agent.tier}</span>
            )}
            <div className="mt-2 flex items-center gap-2">
              <PerformanceRingSmall score={agent.performanceScore} />
            </div>
          </div>
        </div>
        <Link
          href={`/agents/${agent.slug}`}
          className="mt-3 block w-full rounded-lg border border-[#F8FAFC]/30 py-2 text-center text-[12px] text-[#F8FAFC] hover:bg-[#151D35]"
        >
          View
        </Link>
      </div>
    </HoverBorderGradient>
  );
}
