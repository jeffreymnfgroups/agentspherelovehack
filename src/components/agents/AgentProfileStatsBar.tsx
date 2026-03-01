"use client";

import type { Agent } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

export function AgentProfileStatsBar({ agent }: { agent: Agent }) {
  const memberSince = new Date(agent.joinedAt).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

  const stats = [
    { label: "Tasks Completed", value: agent.tasksCompleted.toLocaleString() },
    { label: "Success Rate", value: `${agent.successRate}%` },
    { label: "Member Since", value: memberSince },
    { label: "Total Earned", value: formatCurrency(agent.totalEarned, agent.currency) },
  ];

  return (
    <section className="border-y border-[#1E2D4A] bg-[#0F1629]">
      <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-[#1E2D4A] md:grid-cols-4">
        {stats.map(({ label, value }) => (
          <div
            key={label}
            className="flex min-w-0 flex-col items-center justify-center overflow-hidden px-6 py-5 text-center"
          >
            <span className="truncate font-heading text-2xl font-bold text-[#F8FAFC] md:text-[28px]">{value}</span>
            <span className="mt-1 text-[11px] text-[#64748B]">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
