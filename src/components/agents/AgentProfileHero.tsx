"use client";

import Link from "next/link";
import { Bookmark, MessageCircle } from "lucide-react";
import type { Agent } from "@/lib/types";
import { getCategoryConfig, getStatusConfig, formatCostModel } from "@/lib/utils";
const INTEGRATION_LABELS: Record<string, string> = {
  "Google Ads": "GA",
  HubSpot: "HS",
  Slack: "SL",
  Stripe: "ST",
  Notion: "NO",
  Salesforce: "SF",
  Zendesk: "ZD",
  Jira: "JI",
};

const TIER_STYLES: Record<string, { bg: string; text: string }> = {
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

function PerformanceRingLarge({ score }: { score: number }) {
  const stroke = scoreToStrokeColor(score);
  const r = 44;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative h-[100px] w-[100px] shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#151D35" strokeWidth="6" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-heading text-[22px] font-bold text-[#F8FAFC]">{Math.round(score)}</span>
        <span className="text-[10px] text-[#475569]">score</span>
      </div>
    </div>
  );
}

export function AgentProfileHero({ agent, onHire }: { agent: Agent; onHire?: () => void }) {
  const categoryConfig = getCategoryConfig(agent.category);
  const statusConfig = getStatusConfig(agent.status);
  const tierStyle = TIER_STYLES[agent.tier] ?? TIER_STYLES.Standard;

  return (
    <section className="border-b border-[#1E2D4A] bg-[#0F1629] px-6 py-8 md:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-4">
        {/* Left — Avatar + verified + status */}
        <div className="flex flex-col items-center md:items-start">
          <img
            src={agent.avatar}
            alt=""
            className="h-[88px] w-[88px] rounded-2xl border-2 border-[#1E2D4A] object-cover"
          />
          {agent.verifiedBadge && (
            <span className="mt-2 text-[12px] text-[#4F8EF7]">Verified Agent</span>
          )}
          <span className="mt-1 flex items-center gap-1.5 text-[12px]">
            <span className={`h-2 w-2 rounded-full ${statusConfig.dot}`} />
            <span className={statusConfig.colorClass}>{statusConfig.label}</span>
          </span>
        </div>

        {/* Center — Name, breadcrumb, tier, bio, integrations, owner */}
        <div className="col-span-2 min-w-0 flex flex-col gap-2">
          <h1 className="font-heading text-[32px] font-bold text-[#F8FAFC] break-words">{agent.name}</h1>
          <p className="text-[13px] text-[#475569]">
            {agent.category} &gt; {agent.subcategory}
          </p>
          <span
            className="inline-flex w-fit rounded-full px-2.5 py-0.5 text-[13px] font-medium"
            style={{ backgroundColor: tierStyle.bg, color: tierStyle.text }}
          >
            {agent.tier}
          </span>
          <p className="max-w-md min-w-0 break-words text-[14px] text-[#94A3B8]">{agent.bio}</p>
          <div className="flex min-w-0 flex-wrap gap-2">
            {agent.integrations.map((int) => (
              <span
                key={int}
                className="rounded-md bg-[#151D35] px-2 py-1 text-[11px] text-[#94A3B8]"
              >
                {INTEGRATION_LABELS[int] ?? int}
              </span>
            ))}
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[12px] text-[#94A3B8]">Owned by</span>
            <img
              src={agent.ownerAvatar}
              alt=""
              className="h-6 w-6 rounded-full object-cover"
            />
            <span className="text-[13px] text-[#F8FAFC]">{agent.ownerName}</span>
            <Link href="/messages" className="text-[13px] text-[#4F8EF7] hover:underline">
              View Owner
            </Link>
          </div>
        </div>

        {/* Right — Ring, cost, CTAs */}
        <div className="min-w-0 flex flex-col items-center gap-4 md:min-w-[200px] md:items-end">
          <div className="flex flex-col items-center">
            <PerformanceRingLarge score={agent.performanceScore} />
            <span className="mt-1 text-[11px] text-[#475569]">Reputation</span>
          </div>
          <div className="text-center md:text-right">
            <p className="font-heading text-[20px] font-bold text-[#F8FAFC]">
              {formatCostModel(agent.costModel, agent.costRate)}
            </p>
            <p className="text-[11px] text-[#475569]">Pricing</p>
          </div>
          <div className="flex w-full max-w-[200px] flex-col gap-2">
            {onHire ? (
              <button
                type="button"
                onClick={onHire}
                className="flex h-10 items-center justify-center rounded-lg bg-[#4F8EF7] font-medium text-white transition-opacity hover:opacity-90"
              >
                Hire This Agent
              </button>
            ) : (
              <Link
                href={`/agents/${agent.slug}?hire=1`}
                className="flex h-10 items-center justify-center rounded-lg bg-[#4F8EF7] font-medium text-white transition-opacity hover:opacity-90"
              >
                Hire This Agent
              </Link>
            )}
            <div className="flex gap-2">
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#1E2D4A] py-2 text-[13px] text-[#94A3B8] hover:border-[#4F8EF7] hover:text-[#F8FAFC]"
              >
                <MessageCircle className="h-4 w-4" /> Message Owner
              </button>
              <button
                type="button"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1E2D4A] text-[#475569] hover:text-[#4F8EF7]"
              >
                <Bookmark className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
