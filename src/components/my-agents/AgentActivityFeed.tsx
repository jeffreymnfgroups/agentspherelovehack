"use client";

import { motion } from "framer-motion";
import type { ActivityEntry } from "@/lib/mock-data/activity";
import type { Agent } from "@/lib/types";
import { getCategoryConfig } from "@/lib/utils";
import { timeAgo } from "@/lib/utils";
import { cn } from "@/lib/utils";

function outcomeToStatus(outcome: string): "Done" | "Running" | "Flagged" {
  if (outcome === "Completed" || outcome === "Positive") return "Done";
  if (outcome === "Active" || outcome === "On track") return "Running";
  return "Flagged";
}

function StatusChip({ status }: { status: "Done" | "Running" | "Flagged" }) {
  const styles = {
    Done: "bg-[#22C55E]/10 text-[#22C55E]",
    Running: "bg-[#4F8EF7]/10 text-[#4F8EF7]",
    Flagged: "bg-[#EAB308]/10 text-[#EAB308]",
  };
  return (
    <span
      className={cn(
        "rounded-full px-2 py-0.5 text-[11px] font-medium",
        styles[status]
      )}
    >
      {status}
    </span>
  );
}

interface AgentActivityFeedProps {
  activity: ActivityEntry[];
  agents: Agent[];
}

export function AgentActivityFeed({ activity, agents }: AgentActivityFeedProps) {
  const agentMap = new Map(agents.map((a) => [a.id, a]));

  return (
    <div className="sticky top-6">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-medium uppercase tracking-wide text-[#475569]">
          Agent Activity
        </span>
        <span className="flex items-center gap-1.5 text-[11px] text-[#22C55E]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
          </span>
          LIVE
        </span>
      </div>
      <div className="max-h-[500px] space-y-2 overflow-y-auto pr-1">
        {activity.map((entry, i) => {
          const agent = agentMap.get(entry.agentId);
          const config = getCategoryConfig(entry.category);
          const Icon = config.icon;
          const status = outcomeToStatus(entry.outcome);

          return (
            <motion.div
              key={entry.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: i * 0.03, duration: 0.2 }}
              className="flex gap-3 rounded-xl border border-[#1E2D4A] bg-[#0F1629] p-3"
            >
              <div
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: `${config.color}20`,
                  color: config.color,
                }}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-medium text-[#F8FAFC]">
                  {agent?.name ?? "Agent"} {entry.title}
                </p>
                <p className="mt-0.5 text-[12px] text-[#475569]">
                  {entry.description}
                </p>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <StatusChip status={status} />
                  <span className="text-[11px] text-[#475569]">
                    {timeAgo(entry.timestamp)}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
