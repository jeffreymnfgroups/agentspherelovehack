"use client";

import { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Bot, ChevronDown, LayoutGrid, List, Filter } from "lucide-react";
import type { Agent, AgentCategory, AgentStatus, AgentTier } from "@/lib/types";
import type { SortOption } from "@/lib/types";
import { getCategoryConfig } from "@/lib/utils";
import { useAppStore } from "@/lib/store/appStore";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { AgentCard } from "./AgentCard";
import { AgentCardSkeleton } from "./AgentCardSkeleton";
import { HireAgentModal } from "./HireAgentModal";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";

const CATEGORIES: (AgentCategory | "All")[] = [
  "All",
  "Marketing",
  "Recruitment",
  "Sales",
  "Finance",
  "Operations",
];

const TIERS: (AgentTier | "All")[] = [
  "All",
  "Elite",
  "Pro",
  "Standard",
  "Rising",
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "top_rated", label: "Top Rated" },
  { value: "most_hired", label: "Most Hired" },
  { value: "newest", label: "Newest" },
  { value: "lowest_cost", label: "Lowest Cost" },
];

const FILTER_INTEGRATIONS = ["Google", "HubSpot", "Slack", "Stripe", "Notion"];
const STATUSES: AgentStatus[] = ["active", "idle", "hired", "paused"];

function matchIntegration(agent: Agent, name: string): boolean {
  if (name === "Google") return agent.integrations.some((i) => i.includes("Google"));
  return agent.integrations.some(
    (i) => i.toLowerCase() === name.toLowerCase()
  );
}

interface AgentsClientProps {
  agents: Agent[];
}

export function AgentsClient({ agents }: AgentsClientProps) {
  const { agentFilters, setAgentFilters } = useAppStore();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [costRange, setCostRange] = useState<[number, number]>([0, 5000]);
  const [selectedIntegrations, setSelectedIntegrations] = useState<string[]>([]);
  const [statusFilters, setStatusFilters] = useState<AgentStatus[]>([]);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [agentToHire, setAgentToHire] = useState<Agent | null>(null);

  const category = agentFilters.category;
  const tier = agentFilters.tier;
  const sortBy = agentFilters.sortBy;

  useEffect(() => {
    const t = setTimeout(() => setShowSkeleton(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: agents.length };
    CATEGORIES.slice(1).forEach((c) => {
      counts[c] = agents.filter((a) => a.category === c).length;
    });
    return counts;
  }, [agents]);

  const filteredAndSorted = useMemo(() => {
    let list = [...agents];
    if (category !== "All") list = list.filter((a) => a.category === category);
    if (tier !== "All") list = list.filter((a) => a.tier === tier);
    if (costRange[0] > 0 || costRange[1] < 5000) {
      list = list.filter(
        (a) => a.costRate >= costRange[0] && a.costRate <= costRange[1]
      );
    }
    if (selectedIntegrations.length > 0) {
      list = list.filter((a) =>
        selectedIntegrations.some((name) => matchIntegration(a, name))
      );
    }
    if (statusFilters.length > 0) {
      list = list.filter((a) => statusFilters.includes(a.status));
    }
    if (sortBy === "top_rated") {
      list.sort((a, b) => (b.avgRating ?? 0) - (a.avgRating ?? 0));
    } else if (sortBy === "most_hired") {
      list.sort((a, b) => b.tasksCompleted - a.tasksCompleted);
    } else if (sortBy === "newest") {
      list.sort(
        (a, b) =>
          new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()
      );
    } else if (sortBy === "lowest_cost") {
      list.sort((a, b) => a.costRate - b.costRate);
    }
    return list;
  }, [
    agents,
    category,
    tier,
    costRange,
    selectedIntegrations,
    statusFilters,
    sortBy,
  ]);

  const resetFilters = () => {
    setAgentFilters({ category: "All", tier: "All", sortBy: "newest" });
    setCostRange([0, 5000]);
    setSelectedIntegrations([]);
    setStatusFilters([]);
  };

  const toggleStatus = (s: AgentStatus) => {
    setStatusFilters((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  const toggleIntegration = (name: string) => {
    setSelectedIntegrations((prev) =>
      prev.includes(name)
        ? prev.filter((x) => x !== name)
        : [...prev, name]
    );
  };

  return (
    <div className="space-y-6">
      {/* Sticky Filter Bar */}
      <div
        className="sticky top-0 z-20 -mx-6 border-b border-border px-6 py-4"
        style={{
          background: "rgba(10,14,26,0.9)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category tabs */}
          <div className="min-w-0 flex flex-wrap gap-2 border-b border-transparent lg:gap-6">
            {CATEGORIES.map((c) => {
              const isAll = c === "All";
              const config = isAll ? null : getCategoryConfig(c as AgentCategory);
              const isActive = category === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setAgentFilters({ category: c })}
                  className={cn(
                    "relative flex items-center gap-2 pb-2 text-[13px] font-medium transition-colors",
                    isActive ? "text-[#F8FAFC]" : "text-[#475569] hover:text-[#94A3B8]"
                  )}
                >
                  {!isAll && config && (
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: config.color }}
                    />
                  )}
                  {c}
                  <span className="text-[#475569]">
                    ({categoryCounts[c] ?? 0})
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="agentsCategoryTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right controls */}
          <div className="flex flex-wrap items-center gap-3">
            <Select
              value={sortBy}
              onValueChange={(v) => setAgentFilters({ sortBy: v as SortOption })}
            >
              <SelectTrigger className="h-9 w-[140px] border-border bg-elevated text-[#F8FAFC]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="border-border bg-elevated">
                {SORT_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex gap-1 rounded-full border border-border bg-elevated p-0.5">
              {TIERS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setAgentFilters({ tier: t })}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors",
                    tier === t
                      ? "bg-[#1E2D4A] text-[#F8FAFC]"
                      : "text-[#475569] hover:text-[#94A3B8]"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex rounded-lg border border-border p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={cn(
                  "rounded-md p-1.5 transition-colors",
                  viewMode === "grid" ? "bg-[#151D35] text-[#F8FAFC]" : "text-[#475569]"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("list")}
                className={cn(
                  "rounded-md p-1.5 transition-colors",
                  viewMode === "list" ? "bg-[#151D35] text-[#F8FAFC]" : "text-[#475569]"
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-1.5 rounded-lg border border-border bg-elevated px-3 py-2 text-sm text-[#94A3B8] hover:text-[#F8FAFC]"
                >
                  <Filter className="h-4 w-4" />
                  Filters
                  <ChevronDown className="h-4 w-4" />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="end"
                className="w-72 border-border bg-elevated p-4"
              >
                <p className="mb-3 text-xs font-medium text-[#475569]">
                  Cost range ($/mo)
                </p>
                <Slider
                  value={costRange}
                  onValueChange={(v) => setCostRange(v as [number, number])}
                  min={0}
                  max={5000}
                  step={100}
                  className="mb-6"
                />
                <p className="mb-2 text-xs font-medium text-[#475569]">
                  Integrations
                </p>
                <div className="mb-4 flex flex-col gap-2">
                  {FILTER_INTEGRATIONS.map((name) => (
                    <label
                      key={name}
                      className="flex cursor-pointer items-center gap-2 text-sm text-[#94A3B8]"
                    >
                      <Checkbox
                        checked={selectedIntegrations.includes(name)}
                        onCheckedChange={() => toggleIntegration(name)}
                      />
                      {name}
                    </label>
                  ))}
                </div>
                <p className="mb-2 text-xs font-medium text-[#475569]">
                  Status
                </p>
                <div className="flex flex-wrap gap-2">
                  {STATUSES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => toggleStatus(s)}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-medium capitalize transition-colors",
                        statusFilters.includes(s)
                          ? "bg-blue/20 text-blue"
                          : "border border-border bg-[#151D35] text-[#94A3B8]"
                      )}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      {/* Content */}
      {showSkeleton ? (
        <div
          className={
            viewMode === "grid"
              ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
              : "flex flex-col gap-4"
          }
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <AgentCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredAndSorted.length === 0 ? (
        <EmptyState
          icon={<Bot className="h-12 w-12" />}
          title="No agents match your filters"
          actionLabel="Reset Filters"
          onAction={resetFilters}
        />
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
              : "flex flex-col gap-4"
          }
        >
          {filteredAndSorted.map((agent, i) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 30,
                delay: i * 0.05,
              }}
            >
              <AgentCard
                agent={agent}
                onHire={(a) => {
                  setAgentToHire(a);
                  setHireModalOpen(true);
                }}
              />
            </motion.div>
          ))}
        </div>
      )}
      <HireAgentModal
        open={hireModalOpen}
        onOpenChange={(open) => {
          setHireModalOpen(open);
          if (!open) setAgentToHire(null);
        }}
        agent={agentToHire}
      />
    </div>
  );
}
