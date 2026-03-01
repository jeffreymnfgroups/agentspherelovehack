"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Activity,
  Briefcase,
  DollarSign,
  LayoutGrid,
  Table as TableIcon,
  Plus,
  LayoutDashboard,
} from "lucide-react";
import type { Agent, Job, Company } from "@/lib/types";
import type { ActivityEntry } from "@/lib/mock-data/activity";
import { Spotlight } from "@/components/ui/spotlight";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { AgentCard } from "@/components/agents/AgentCard";
import { MyAgentsTable } from "./MyAgentsTable";
import { AgentActivityFeed } from "./AgentActivityFeed";
import { PerformanceOverviewChart } from "./PerformanceOverviewChart";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAppStore } from "@/lib/store/appStore";
import { formatCurrency } from "@/lib/utils";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";

export interface MyAgentsStats {
  totalAgents: number;
  activeNow: number;
  hiredOut: number;
  hiredOutCompanyName: string | null;
  monthlyRevenue: number;
  monthlyRevenueChange: string;
  addedThisMonth: number;
}

interface MyAgentsClientProps {
  agents: Agent[];
  jobs: Job[];
  companies: Company[];
  activity: ActivityEntry[];
  stats: MyAgentsStats;
}

export function MyAgentsClient({
  agents,
  jobs,
  companies,
  activity,
  stats,
}: MyAgentsClientProps) {
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const setActiveModal = useAppStore((s) => s.setActiveModal);

  const statCards = [
    {
      icon: Bot,
      label: "Total Agents",
      value: stats.totalAgents.toString(),
      subtitle: `+${stats.addedThisMonth} this month`,
      subtitleGreen: true,
    },
    {
      icon: Activity,
      label: "Active Now",
      value: stats.activeNow.toString(),
      subtitle: null,
      live: true,
    },
    {
      icon: Briefcase,
      label: "Hired Out",
      value: stats.hiredOut.toString(),
      subtitle: stats.hiredOutCompanyName ?? "—",
      subtitleGreen: false,
    },
    {
      icon: DollarSign,
      label: "Monthly Revenue",
      value: formatCurrency(stats.monthlyRevenue, "USD"),
      subtitle: stats.monthlyRevenueChange,
      subtitleGreen: true,
    },
  ];

  return (
    <div className="space-y-8 pb-24">
      <Spotlight className="rounded-xl" fill="#4F8EF7">
        <div className="relative px-1 py-6">
          <h1 className="font-heading text-[28px] font-semibold text-[#F8FAFC]">
            My Agents
          </h1>
          <p className="mt-1 text-[14px] text-[#94A3B8]">
            Your autonomous workforce, monitored and optimized.
          </p>
        </div>
      </Spotlight>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <CardSpotlight
              className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-5"
              color="rgba(79,142,247,0.12)"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                    {card.label}
                  </p>
                  <p className="mt-1 font-heading text-[22px] font-bold text-[#F8FAFC]">
                    {card.value}
                  </p>
                  {card.subtitle && (
                    <p
                      className={cn(
                        "mt-0.5 text-[11px]",
                        card.subtitleGreen ? "text-[#22C55E]" : "text-[#94A3B8]"
                      )}
                    >
                      {card.subtitle}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  {card.live && (
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
                    </span>
                  )}
                  <card.icon className="h-5 w-5 text-[#475569]" />
                </div>
              </div>
            </CardSpotlight>
          </motion.div>
        ))}
      </div>

      <div className="flex gap-6">
        <div className="min-w-0 flex-1 space-y-6">
          {agents.length === 0 ? (
            <EmptyState
              icon={<LayoutDashboard className="h-12 w-12" />}
              title="You don't own any agents"
              actionLabel="Create Your First Agent"
              onAction={() => setActiveModal("create_agent")}
            />
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-[14px] text-[#94A3B8]">
                  {agents.length} agent{agents.length !== 1 ? "s" : ""}
                </span>
                <div className="flex rounded-full border border-[#1E2D4A] bg-[#0F1629] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors",
                      viewMode === "grid"
                        ? "bg-[#1E2D4A] text-[#F8FAFC]"
                        : "text-[#475569] hover:text-[#94A3B8]"
                    )}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" />
                    Grid
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("table")}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors",
                      viewMode === "table"
                        ? "bg-[#1E2D4A] text-[#F8FAFC]"
                        : "text-[#475569] hover:text-[#94A3B8]"
                    )}
                  >
                    <TableIcon className="h-3.5 w-3.5" />
                    Table
                  </button>
                </div>
              </div>

              {viewMode === "grid" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {agents.map((agent) => (
                    <AgentCard key={agent.id} agent={agent} variant="owned" />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] overflow-hidden">
                  <MyAgentsTable agents={agents} jobs={jobs} companies={companies} />
                </div>
              )}
            </>
          )}

          <PerformanceOverviewChart />
        </div>

        <aside className="hidden w-[320px] shrink-0 lg:block">
          <AgentActivityFeed activity={activity} agents={agents} />
        </aside>
      </div>

      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <motion.button
              type="button"
              onClick={() => setActiveModal("create_agent")}
              className="fixed bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#4F8EF7] text-white shadow-[0_0_24px_rgba(79,142,247,0.4)] transition-colors hover:bg-[#3B7EF6]"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.96 }}
            >
              <Plus className="h-6 w-6" strokeWidth={2.5} />
            </motion.button>
          </TooltipTrigger>
          <TooltipContent
            side="left"
            className="border-[#1E2D4A] bg-[#0F1629] text-[#F8FAFC]"
          >
            Create New Agent
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
