"use client";

import type { Agent } from "@/lib/types";
import { getCategoryConfig } from "@/lib/utils";
import type { RiskLevel } from "@/lib/mock-data/governance";

const TIER_STYLES: Record<string, { bg: string; text: string }> = {
  Elite: { bg: "#451A03", text: "#EAB308" },
  Pro: { bg: "#1E3A6E", text: "#4F8EF7" },
  Standard: { bg: "#151D35", text: "#94A3B8" },
  Rising: { bg: "#14532D", text: "#22C55E" },
};

const RISK_BANNER: Record<
  RiskLevel,
  { bg: string; text: string; label: string; pulse?: boolean }
> = {
  low: { bg: "#14532D", text: "#22C55E", label: "✓ LOW RISK" },
  medium: { bg: "#451A03", text: "#EAB308", label: "⚠ MEDIUM RISK" },
  high: { bg: "#7F1D1D", text: "#EF4444", label: "🛑 HIGH RISK", pulse: true },
};

export function GovernanceHeroBar({
  agent,
  riskLevel,
}: {
  agent: Agent;
  riskLevel: RiskLevel;
}) {
  const categoryConfig = getCategoryConfig(agent.category);
  const tierStyle = TIER_STYLES[agent.tier] ?? TIER_STYLES.Standard;
  const banner = RISK_BANNER[riskLevel];

  return (
    <section className="border-b border-[#1E2D4A] bg-[#0F1629] px-5 py-5">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <img
            src={agent.avatar}
            alt=""
            className="h-10 w-10 shrink-0 rounded-xl object-cover"
          />
          <span className="font-heading text-[16px] font-semibold text-[#F8FAFC]">
            {agent.name}
          </span>
          <span
            className="rounded-md px-2 py-0.5 text-[12px] font-medium"
            style={{
              backgroundColor: `${categoryConfig.color}20`,
              color: categoryConfig.color,
            }}
          >
            {categoryConfig.label}
          </span>
          <span
            className="rounded-full px-2.5 py-0.5 text-[13px] font-medium"
            style={{ backgroundColor: tierStyle.bg, color: tierStyle.text }}
          >
            {agent.tier}
          </span>
        </div>
        <div
          className={`rounded-xl px-4 py-2 font-heading text-[14px] font-medium`}
          style={{
            backgroundColor: banner.bg,
            color: banner.text,
          }}
        >
          <span className={banner.pulse ? "animate-pulse" : ""}>
            {banner.label}
          </span>
        </div>
      </div>
    </section>
  );
}
