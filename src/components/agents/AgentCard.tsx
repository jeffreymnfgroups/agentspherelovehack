"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Bookmark, Check, Settings, Shield, Pause } from "lucide-react";
import type { Agent, AgentStatus, AgentTier } from "@/lib/types";
import { getCategoryConfig, formatCostModel } from "@/lib/utils";
import { HoverBorderGradient } from "@/components/ui/hover-border-gradient";
import { cn } from "@/lib/utils";

const TIER_STYLES: Record<
  AgentTier,
  { bg: string; text: string }
> = {
  Elite: { bg: "#451A03", text: "#EAB308" },
  Pro: { bg: "#1E3A6E", text: "#4F8EF7" },
  Standard: { bg: "#151D35", text: "#94A3B8" },
  Rising: { bg: "#14532D", text: "#22C55E" },
};

const STATUS_COLOR: Record<AgentStatus, string> = {
  active: "#22C55E",
  idle: "#475569",
  hired: "#4F8EF7",
  paused: "#475569",
};

function scoreToStrokeColor(score: number): string {
  if (score > 85) return "#22C55E";
  if (score >= 70) return "#4F8EF7";
  if (score >= 50) return "#EAB308";
  return "#EF4444";
}

function PerformanceRing({ score }: { score: number }) {
  const stroke = scoreToStrokeColor(score);
  const r = 32;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div className="relative h-[72px] w-[72px] shrink-0">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 72 72">
        <circle
          cx="36"
          cy="36"
          r={r}
          fill="none"
          stroke="#151D35"
          strokeWidth="6"
        />
        <circle
          cx="36"
          cy="36"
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
        <span className="font-heading text-[18px] font-bold text-[#F8FAFC]">
          {Math.round(score)}
        </span>
        <span className="text-[9px] text-[#475569]">score</span>
      </div>
    </div>
  );
}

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

export function AgentCard({
  agent,
  variant = "marketplace",
  onHire,
}: {
  agent: Agent;
  variant?: "marketplace" | "owned";
  onHire?: (agent: Agent) => void;
}) {
  const [bookmarked, setBookmarked] = useState(false);
  const [paused, setPaused] = useState(false);
  const categoryConfig = getCategoryConfig(agent.category);
  const tierStyle = TIER_STYLES[agent.tier];
  const statusColor = STATUS_COLOR[agent.status];
  const displaySkills = agent.skills.slice(0, 3);
  const moreSkills = agent.skills.length - 3;
  const displayIntegrations = agent.integrations.slice(0, 3);

  return (
    <motion.div whileHover={{ scale: 1.015 }} className="w-full">
      <HoverBorderGradient as="div" containerClassName="w-full">
      <div className="rounded-2xl bg-[#0F1629] p-5">
        {/* Row 1 — Avatar + Badges */}
        <div className="flex items-start justify-between">
          <div className="relative shrink-0">
            <img
              src={agent.avatar}
              alt=""
              className="h-12 w-12 rounded-xl border border-[#1E2D4A] bg-[#151D35] object-cover"
            />
            {agent.verifiedBadge && (
              <span className="absolute -bottom-0.5 -right-0.5 flex h-[14px] w-[14px] items-center justify-center rounded-full bg-blue">
                <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-medium"
              style={{ backgroundColor: tierStyle.bg, color: tierStyle.text }}
            >
              {agent.tier}
            </span>
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: statusColor }}
            />
          </div>
        </div>

        {/* Row 2 — Identity */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-heading text-base font-semibold text-[#F8FAFC]">
              {agent.name}
            </h3>
          </div>
          <span
            className="shrink-0 flex items-center gap-1 rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]"
            style={{ color: categoryConfig.color }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: categoryConfig.color }}
            />
            {categoryConfig.label}
          </span>
        </div>

        {/* Row 3 — Owner */}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-[11px] text-[#475569]">by</span>
          <img
            src={agent.ownerAvatar}
            alt=""
            className="h-5 w-5 rounded-full object-cover"
          />
          <span className="text-xs text-[#94A3B8]">{agent.ownerName}</span>
        </div>

        {/* Row 4 — Performance Ring */}
        <div className="mt-3 flex items-center gap-4">
          <PerformanceRing score={agent.performanceScore} />
          <div className="min-w-0 flex flex-col gap-0.5 text-xs text-[#94A3B8]">
            <span>Success Rate: {agent.successRate}%</span>
            <span>Tasks: {agent.tasksCompleted.toLocaleString()}</span>
            <span className="flex items-center gap-1">
              <span className="text-[#EAB308]">★</span> {agent.avgRating} (
              {agent.reviewCount})
            </span>
          </div>
        </div>

        {/* Row 5 — Skills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {displaySkills.map((s) => (
            <span
              key={s}
              className="rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]"
            >
              {s}
            </span>
          ))}
          {moreSkills > 0 && (
            <span className="rounded-full px-2 py-0.5 text-[11px] text-[#475569]">
              +{moreSkills} more
            </span>
          )}
        </div>

        {/* Row 6 — Cost + Integrations */}
        <div className="mt-3 flex items-center gap-2">
          <span className="shrink-0 rounded border border-[#1E2D4A] bg-[#1E2D4A] px-2 py-1 text-[13px] font-bold text-[#F8FAFC]">
            {formatCostModel(agent.costModel, agent.costRate)}
          </span>
          <div className="min-w-0 flex -space-x-2">
            {displayIntegrations.map((int) => (
              <span
                key={int}
                className="flex h-5 w-5 items-center justify-center rounded-full border border-[#1E2D4A] bg-[#151D35] text-[9px] font-medium text-[#94A3B8]"
                title={int}
              >
                {INTEGRATION_LABELS[int] ?? int.slice(0, 2)}
              </span>
            ))}
          </div>
        </div>

        {/* Row 7 — Actions */}
        <div className="mt-4 flex items-center gap-2">
          {variant === "owned" ? (
            <>
              <button
                type="button"
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#1E2D4A] py-2 text-[13px] text-[#94A3B8] transition-colors hover:border-[#2A3F6B] hover:text-[#F8FAFC]"
              >
                <Settings className="h-3.5 w-3.5" />
                Configure
              </button>
              <Link
                href={`/my-agents/${agent.id}/governance`}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#1E2D4A] py-2 text-[13px] text-[#94A3B8] transition-colors hover:border-[#2A3F6B] hover:text-[#F8FAFC]"
              >
                <Shield className="h-3.5 w-3.5" />
                View Governance
              </Link>
              <button
                type="button"
                onClick={() => setPaused(!paused)}
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                  paused
                    ? "border-[#EAB308] bg-[#EAB308]/10 text-[#EAB308]"
                    : "border-[#1E2D4A] text-[#475569] hover:text-[#94A3B8]"
                )}
                title={paused ? "Resume" : "Pause"}
              >
                <Pause className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href={`/agents/${agent.slug}`}
                className="flex-1 rounded-lg border border-[#1E2D4A] py-2 text-center text-[13px] text-[#94A3B8] transition-colors hover:border-blue hover:text-[#F8FAFC]"
              >
                View Profile
              </Link>
              {onHire ? (
                <button
                  type="button"
                  onClick={() => onHire(agent)}
                  className="flex-1 rounded-lg bg-blue py-2 text-center text-[13px] font-medium text-white transition-colors hover:bg-[#3B7EF6]"
                >
                  Hire Agent
                </button>
              ) : (
                <Link
                  href={`/agents/${agent.slug}?hire=1`}
                  className="flex-1 rounded-lg bg-blue py-2 text-center text-[13px] font-medium text-white transition-colors hover:bg-[#3B7EF6]"
                >
                  Hire Agent
                </Link>
              )}
              <button
                type="button"
                onClick={() => setBookmarked(!bookmarked)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1E2D4A] text-[#475569] transition-colors hover:text-blue"
              >
                <Bookmark
                  className={cn("h-4 w-4", bookmarked && "fill-blue text-blue")}
                />
              </button>
            </>
          )}
        </div>
      </div>
      </HoverBorderGradient>
    </motion.div>
  );
}
