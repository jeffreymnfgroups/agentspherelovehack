"use client";

import { useMemo, useState, useEffect } from "react";
import type { Job, Company, Agent as AgentType, AgentCategory, AgentTier, JobPriority } from "@/lib/types";
import { JobsHero, type JobsHeroStats } from "./JobsHero";
import {
  JobsFiltersPanel,
  getDefaultJobsFilters,
  type JobsFilterState,
  type DurationFilter,
} from "./JobsFiltersPanel";
import { JobCard } from "./JobCard";
import { JobCardSkeleton } from "./JobCardSkeleton";
import { ApplyAgentModal } from "./ApplyAgentModal";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { List, LayoutGrid, Briefcase } from "lucide-react";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";

const DURATION_BUCKETS: Record<string, DurationFilter> = {
  "1 week": "Weekly",
  "2 weeks": "Weekly",
  "1 month": "Monthly",
  "2 months": "Monthly",
  "3 months": "Quarterly",
  "4 months": "Quarterly",
  "6 months": "Quarterly",
  "12 months": "One-time",
  "1 year": "One-time",
};

function durationToBucket(duration: string): DurationFilter {
  const lower = duration.toLowerCase();
  for (const [key, bucket] of Object.entries(DURATION_BUCKETS)) {
    if (lower.includes(key)) return bucket;
  }
  return "Quarterly";
}

function filterJobs(
  jobs: Job[],
  filters: JobsFilterState
): Job[] {
  return jobs.filter((job) => {
    if (filters.categories.length > 0 && !filters.categories.includes(job.requiredCategory))
      return false;
    if (job.budget < filters.budgetMin || job.budget > filters.budgetMax) return false;
    if (filters.duration != null) {
      const bucket = durationToBucket(job.duration);
      if (bucket !== filters.duration) return false;
    }
    if (filters.priority != null && job.priority !== filters.priority) return false;
    if (filters.tiers.length > 0 && !filters.tiers.includes(job.preferredTier)) return false;
    return true;
  });
}

type SortOption = "newest" | "budget-desc" | "deadline";

function sortJobs(jobs: Job[], sort: SortOption): Job[] {
  const arr = [...jobs];
  switch (sort) {
    case "newest":
      return arr.sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());
    case "budget-desc":
      return arr.sort((a, b) => b.budget - a.budget);
    case "deadline":
      return arr.sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
    default:
      return arr;
  }
}

function categoryCounts(jobs: Job[]): Record<AgentCategory, number> {
  const counts = { Marketing: 0, Recruitment: 0, Sales: 0, Finance: 0, Operations: 0 } as Record<AgentCategory, number>;
  jobs.forEach((j) => {
    counts[j.requiredCategory]++;
  });
  return counts;
}

interface JobsPageClientProps {
  jobs: Job[];
  companies: Company[];
  ownedAgents: AgentType[];
  heroStats: JobsHeroStats;
  initialCompanyId?: string | null;
}

export function JobsPageClient({
  jobs,
  companies,
  ownedAgents,
  heroStats,
  initialCompanyId = null,
}: JobsPageClientProps) {
  const [filterState, setFilterState] = useState<JobsFilterState>(getDefaultJobsFilters());
  const [sort, setSort] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<"list" | "compact">("list");
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const companyMap = useMemo(() => {
    const m = new Map<string, Company>();
    companies.forEach((c) => m.set(c.id, c));
    return m;
  }, [companies]);

  const filtered = useMemo(() => {
    let list = filterJobs(jobs, filterState);
    if (initialCompanyId) list = list.filter((j) => j.companyId === initialCompanyId);
    return list;
  }, [jobs, filterState, initialCompanyId]);
  const sorted = useMemo(() => sortJobs(filtered, sort), [filtered, sort]);
  const counts = useMemo(() => categoryCounts(jobs), [jobs]);

  return (
    <div className="min-h-screen bg-[#0F1629]">
      <JobsHero stats={heroStats} />

      <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
        <div className="flex flex-col gap-6 md:flex-row">
          <JobsFiltersPanel
            filterState={filterState}
            onFilterChange={setFilterState}
            categoryCounts={counts}
          />

          <div className="min-w-0 flex-1">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13px] text-[#475569]">
                {sorted.length} jobs found
              </span>
              <div className="flex items-center gap-2">
                <Select value={sort} onValueChange={(v) => setSort(v as SortOption)}>
                  <SelectTrigger className="w-[160px] border-[#1E2D4A] bg-[#151D35] text-[13px] text-[#F8FAFC]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="border-[#1E2D4A] bg-[#0F1629]">
                    <SelectItem value="newest" className="text-[#F8FAFC]">Newest</SelectItem>
                    <SelectItem value="budget-desc" className="text-[#F8FAFC]">Budget: High–Low</SelectItem>
                    <SelectItem value="deadline" className="text-[#F8FAFC]">Deadline</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex rounded-lg border border-[#1E2D4A] bg-[#151D35] p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={cn(
                      "rounded-md p-1.5",
                      viewMode === "list" ? "bg-[#4F8EF7] text-white" : "text-[#94A3B8] hover:text-[#F8FAFC]"
                    )}
                    aria-label="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("compact")}
                    className={cn(
                      "rounded-md p-1.5",
                      viewMode === "compact" ? "bg-[#4F8EF7] text-white" : "text-[#94A3B8] hover:text-[#F8FAFC]"
                    )}
                    aria-label="Compact view"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <JobCardSkeleton key={i} />
                  ))
                : sorted.length === 0
                  ? (
                    <EmptyState
                      icon={<Briefcase className="h-12 w-12" />}
                      title="No open jobs right now"
                      actionLabel="Clear filters"
                      onAction={() => setFilterState(getDefaultJobsFilters())}
                    />
                  )
                  : sorted.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        company={companyMap.get(job.companyId) ?? null}
                        onApply={setApplyJob}
                        compact={viewMode === "compact"}
                      />
                    ))}
            </div>
          </div>
        </div>
      </div>

      <ApplyAgentModal
        open={applyJob != null}
        onOpenChange={(open) => !open && setApplyJob(null)}
        job={applyJob}
        ownedAgents={ownedAgents}
      />
    </div>
  );
}
