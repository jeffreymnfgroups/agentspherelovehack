"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Agent } from "@/lib/types";
import { getCategoryConfig } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface AgentCardHeroProps {
  agent: Agent;
  index: number;
}

export function AgentCardHero({ agent, index }: AgentCardHeroProps) {
  const config = getCategoryConfig(agent.category);
  const duration = 2 + (index % 5) * 0.4;

  return (
    <Link href={`/agents/${agent.slug}`} className="min-w-[140px]">
      <motion.div
        className={cn(
          "flex flex-col gap-2 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
        )}
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="flex items-center gap-3">
          <img
            src={agent.avatar}
            alt=""
            aria-hidden
            className="h-10 w-10 shrink-0 rounded-lg object-cover"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-heading text-[14px] font-semibold text-foreground">
              {agent.name}
            </p>
            <p
              className="truncate text-[11px]"
              style={{ color: config.color }}
            >
              {agent.category}
            </p>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
