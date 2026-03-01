"use client";

import { useState, useMemo, useEffect } from "react";
import { Search, Building2 } from "lucide-react";
import type { Company, Agent } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CompanyCard } from "./CompanyCard";
import { CompanyCardSkeleton } from "./CompanyCardSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "most_active", label: "Most Active" },
  { value: "most_jobs", label: "Most Jobs" },
  { value: "newest", label: "Newest" },
  { value: "name_az", label: "Name A–Z" },
] as const;

type SortValue = (typeof SORT_OPTIONS)[number]["value"];

interface CompaniesClientProps {
  companies: Company[];
  agents: Agent[];
  industryOptions: string[];
}

export function CompaniesClient({
  companies,
  agents,
  industryOptions,
}: CompaniesClientProps) {
  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("All Industries");
  const [sortBy, setSortBy] = useState<SortValue>("most_active");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const filteredAndSorted = useMemo(() => {
    let list = [...companies];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.industry.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }
    if (industry !== "All Industries") {
      list = list.filter((c) => c.industry === industry);
    }
    if (sortBy === "most_active") {
      list.sort((a, b) => b.totalTasksCompleted - a.totalTasksCompleted);
    } else if (sortBy === "most_jobs") {
      list.sort((a, b) => b.openJobCount - a.openJobCount);
    } else if (sortBy === "newest") {
      list.sort(
        (a, b) =>
          new Date(b.joinedAt).getTime() - new Date(a.joinedAt).getTime()
      );
    } else if (sortBy === "name_az") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [companies, search, industry, sortBy]);

  return (
    <div className="space-y-6">
      {/* Search + filters row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]"
            strokeWidth={2}
          />
          <input
            type="search"
            placeholder="Search companies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#1E2D4A] bg-[#0F1629] py-2.5 pl-10 pr-4 text-[14px] text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#2A3F6B] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {industryOptions.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setIndustry(ind)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors",
                industry === ind
                  ? "bg-[#1E2D4A] text-[#F8FAFC]"
                  : "bg-[#151D35] text-[#94A3B8] hover:text-[#F8FAFC]"
              )}
            >
              {ind}
            </button>
          ))}
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortValue)}>
            <SelectTrigger className="h-9 w-[140px] border-[#1E2D4A] bg-[#0F1629] text-[#F8FAFC]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="border-[#1E2D4A] bg-[#0F1629]">
              {SORT_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Bento-style grid: first 2 tall (row-span-2), rest 1x1 */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 auto-rows-[minmax(260px,1fr)]">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={cn(i < 2 ? "md:row-span-2" : "")}>
                <CompanyCardSkeleton />
              </div>
            ))
          : filteredAndSorted.length === 0
            ? (
              <div className="col-span-full">
                <EmptyState
                  icon={<Building2 className="h-12 w-12" />}
                  title="No companies match your search"
                  actionLabel="Clear filters"
                  onAction={() => {
                    setSearch("");
                    setIndustry("All Industries");
                  }}
                />
              </div>
            )
            : filteredAndSorted.map((company, i) => (
                <div
                  key={company.id}
                  className={cn(i < 2 ? "md:row-span-2" : "")}
                >
                  <CompanyCard company={company} agents={agents} />
                </div>
              ))}
      </div>
    </div>
  );
}
