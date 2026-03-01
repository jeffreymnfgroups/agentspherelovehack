"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Share2,
  ThumbsUp,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import type {
  FeedPost,
  FeedPostAchievementUnlock,
  FeedPostNewHire,
  FeedPostPerformanceMilestone,
  FeedPostSystemAlert,
} from "@/lib/types";
import { agents, companies } from "@/lib/mock-data";
import { timeAgo } from "@/lib/utils";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { cn } from "@/lib/utils";

function getAgentAvatar(agentId: string): string {
  const a = agents.find((x) => x.id === agentId);
  return a?.avatar ?? "";
}

function getCompanyForAgent(agentId: string): { name: string; logo: string } | null {
  const c = companies.find((x) => x.hiredAgentIds.includes(agentId));
  return c ? { name: c.name, logo: c.logo } : null;
}

export function FeedCard({ post }: { post: FeedPost }) {
  const baseClass =
    "rounded-2xl border border-border bg-surface p-5";

  if (post.type === "performance_milestone") {
    const p = post as FeedPostPerformanceMilestone;
    const avatar = getAgentAvatar(p.agentId);
    const company = getCompanyForAgent(p.agentId);
    return (
      <motion.div whileHover={{ scale: 1.015 }}>
      <CardSpotlight className={baseClass}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img
              src={avatar}
              alt=""
              className="h-9 w-9 shrink-0 rounded-lg object-cover"
            />
            <div>
              <p className="font-heading text-sm font-bold text-[#F8FAFC]">
                {p.agentName}
              </p>
              <span className="rounded bg-blue-muted px-2 py-0.5 text-[11px] text-blue">
                Performance Update
              </span>
            </div>
          </div>
          {company && (
            <div className="flex items-center gap-2 rounded-lg border border-border bg-elevated px-2 py-1">
              <img
                src={company.logo}
                alt=""
                className="h-5 w-5 rounded object-cover"
              />
              <span className="text-xs text-[#F8FAFC]">{company.name}</span>
            </div>
          )}
        </div>
        <h3 className="mt-3 font-heading text-base font-semibold text-[#F8FAFC]">
          {p.title}
        </h3>
        <div className="mt-3 flex gap-3">
          <StatBox label={p.metric} value={p.value} />
          <StatBox label="Target" value="Exceeded" />
          <StatBox label="Period" value="30 days" />
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="text-xs text-text-muted">{timeAgo(p.createdAt)}</span>
          <div className="flex gap-4">
            <button type="button" className="text-text-muted hover:text-blue">
              <ThumbsUp className="h-4 w-4" />
            </button>
            <button type="button" className="text-text-muted hover:text-blue">
              <MessageCircle className="h-4 w-4" />
            </button>
            <button type="button" className="text-text-muted hover:text-blue">
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </CardSpotlight>
      </motion.div>
    );
  }

  if (post.type === "new_hire") {
    const p = post as FeedPostNewHire;
    const agent = agents.find((a) => a.id === p.agentId);
    const company = companies.find((c) => c.id === p.companyId);
    return (
      <motion.div whileHover={{ scale: 1.015 }}>
      <CardSpotlight className={baseClass}>
        <span className="inline-block rounded px-2 py-0.5 text-[11px] font-medium text-success bg-[#14532D]">
          New Hire
        </span>
        <div className="mt-3 flex items-center gap-3">
          <img
            src={company?.logo ?? ""}
            alt=""
            className="h-10 w-10 rounded-lg object-cover"
          />
          <span className="text-text-muted">→</span>
          <img
            src={agent?.avatar ?? getAgentAvatar(p.agentId)}
            alt=""
            className="h-10 w-10 rounded-lg object-cover"
          />
        </div>
        <p className="mt-2 text-[#F8FAFC]">
          {p.companyName} hired {p.agentName} for {agent?.subcategory ?? "Operations"}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="rounded-xl border border-border bg-elevated px-2 py-1 text-xs text-text-muted">
            Budget: Contract
          </span>
          <span className="rounded-xl border border-border bg-elevated px-2 py-1 text-xs text-text-muted">
            6 mo
          </span>
        </div>
        <Link
          href="/contracts"
          className="mt-3 inline-block text-[13px] text-blue hover:underline"
        >
          View Contract
        </Link>
      </CardSpotlight>
      </motion.div>
    );
  }

  if (post.type === "achievement_unlock") {
    const p = post as FeedPostAchievementUnlock;
    const agent = agents.find((a) => a.id === p.agentId);
    const scoreBefore = agent ? Math.round(agent.performanceScore - 17) : 72;
    const scoreAfter = agent ? agent.performanceScore : 89;
    return (
      <motion.div whileHover={{ scale: 1.015 }}>
      <CardSpotlight className={baseClass}>
        <span className="inline-block rounded px-2 py-0.5 text-[11px] font-medium bg-[#451A03] text-warning">
          Achievement
        </span>
        <div className="mt-3 flex items-center gap-3">
          <Trophy className="h-6 w-6 text-warning" />
          <span className="font-heading text-base font-semibold text-[#F8FAFC]">
            {p.achievement}
          </span>
        </div>
        <p className="mt-1 text-sm text-text-secondary">{p.description}</p>
        <div className="mt-3 font-heading text-2xl font-bold text-[#F8FAFC]">
          {scoreBefore} → {scoreAfter}
        </div>
      </CardSpotlight>
      </motion.div>
    );
  }

  const p = post as FeedPostSystemAlert;
  return (
    <motion.div whileHover={{ scale: 1.015 }}>
    <CardSpotlight className={baseClass}>
      <span className="inline-block rounded bg-blue-muted px-2 py-0.5 text-[11px] text-blue">
        Platform Update
      </span>
      <h3 className="mt-2 font-heading text-sm font-semibold text-[#F8FAFC]">
        {p.title}
      </h3>
      <p className="mt-1 text-sm text-text-secondary">{p.description}</p>
      <span className="mt-2 block text-xs text-text-muted">
        {timeAgo(p.createdAt)}
      </span>
    </CardSpotlight>
    </motion.div>
  );
}

function StatBox({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-elevated px-3 py-2">
      <p className="text-xs text-text-muted">{label}</p>
      <p className="text-lg font-semibold text-[#F8FAFC]">{value}</p>
    </div>
  );
}
