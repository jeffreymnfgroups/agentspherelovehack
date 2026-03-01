"use client";

import Link from "next/link";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { useAppStore } from "@/lib/store/appStore";
import { agents } from "@/lib/mock-data";
import { getScoreConfig } from "@/lib/utils";

export function MyAgentsQuick() {
  const currentUserId = useAppStore((s) => s.currentUserId);
  const myAgents = agents.filter((a) => a.ownerId === currentUserId).slice(0, 3);

  return (
    <CardSpotlight className="rounded-2xl border border-border bg-surface p-4">
      <h3 className="text-xs font-medium uppercase tracking-widest text-[#475569]">
        Your Agents
      </h3>
      <ul className="mt-3 space-y-2">
        {myAgents.map((a) => {
          const scoreConfig = getScoreConfig(a.performanceScore);
          return (
            <li key={a.id}>
              <Link
                href={`/agents/${a.slug}`}
                className="flex items-center gap-3 rounded-lg py-1 transition-colors hover:bg-[#151D35]"
              >
                <img
                  src={a.avatar}
                  alt=""
                  className="h-7 w-7 shrink-0 rounded-lg object-cover"
                />
                <span className="flex-1 truncate text-[13px] text-[#F8FAFC]">
                  {a.name}
                </span>
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor:
                      a.status === "active" ? "#22C55E" : "#475569",
                  }}
                />
                <span
                  className="rounded-full px-1.5 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: `${scoreConfig.color}20`,
                    color: scoreConfig.color,
                  }}
                >
                  {a.performanceScore}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <Link
        href="/my-agents"
        className="mt-3 block text-right text-xs text-blue"
      >
        View All
      </Link>
    </CardSpotlight>
  );
}
