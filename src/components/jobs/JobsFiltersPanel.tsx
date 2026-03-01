"use client";

import { getCategoryConfig } from "@/lib/utils";
import type { AgentCategory, AgentTier, JobPriority } from "@/lib/types";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

const CATEGORIES: AgentCategory[] = ["Marketing", "Recruitment", "Sales", "Finance", "Operations"];
const DURATION_OPTIONS = ["Weekly", "Monthly", "Quarterly", "One-time"] as const;
const PRIORITY_OPTIONS: JobPriority[] = ["urgent", "normal", "low"];
const TIERS: AgentTier[] = ["Elite", "Pro", "Standard", "Rising"];

export type DurationFilter = (typeof DURATION_OPTIONS)[number] | null;

export interface JobsFilterState {
  categories: AgentCategory[];
  budgetMin: number;
  budgetMax: number;
  duration: DurationFilter;
  priority: JobPriority | null;
  tiers: AgentTier[];
}

const defaultFilters: JobsFilterState = {
  categories: [],
  budgetMin: 0,
  budgetMax: 10000,
  duration: null,
  priority: null,
  tiers: [],
};

export function getDefaultJobsFilters(): JobsFilterState {
  return { ...defaultFilters };
}

export function countActiveFilters(f: JobsFilterState): number {
  let n = 0;
  if (f.categories.length > 0) n++;
  if (f.budgetMin > 0 || f.budgetMax < 10000) n++;
  if (f.duration != null) n++;
  if (f.priority != null) n++;
  if (f.tiers.length > 0) n++;
  return n;
}

interface JobsFiltersPanelProps {
  filterState: JobsFilterState;
  onFilterChange: (state: JobsFilterState) => void;
  categoryCounts: Record<AgentCategory, number>;
}

export function JobsFiltersPanel({
  filterState,
  onFilterChange,
  categoryCounts,
}: JobsFiltersPanelProps) {
  const set = (patch: Partial<JobsFilterState>) => {
    onFilterChange({ ...filterState, ...patch });
  };

  const clearAll = () => {
    onFilterChange(getDefaultJobsFilters());
  };

  const toggleCategory = (cat: AgentCategory) => {
    const next = filterState.categories.includes(cat)
      ? filterState.categories.filter((c) => c !== cat)
      : [...filterState.categories, cat];
    set({ categories: next });
  };

  const toggleTier = (tier: AgentTier) => {
    const next = filterState.tiers.includes(tier)
      ? filterState.tiers.filter((t) => t !== tier)
      : [...filterState.tiers, tier];
    set({ tiers: next });
  };

  const activeCount = countActiveFilters(filterState);

  return (
    <aside className="w-full shrink-0 md:w-[280px]">
      <div className="rounded-xl border border-[#1E2D4A] bg-[#0F1629] p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-[13px] font-semibold text-[#F8FAFC]">Filters</h2>
          <button
            type="button"
            onClick={clearAll}
            className="text-[12px] text-[#4F8EF7] hover:underline"
          >
            Clear All
          </button>
        </div>
        <div className="mb-4 h-px bg-[#1E2D4A]" />

        {/* Agent Category */}
        <div className="mb-5">
          <p className="mb-2 text-[12px] font-medium text-[#94A3B8]">Agent Category</p>
          <div className="space-y-2">
            {CATEGORIES.map((cat) => {
              const config = getCategoryConfig(cat);
              return (
                <label
                  key={cat}
                  className="flex cursor-pointer items-center gap-2 text-[13px] text-[#F8FAFC]"
                >
                  <Checkbox
                    checked={filterState.categories.includes(cat)}
                    onCheckedChange={() => toggleCategory(cat)}
                    className="h-4 w-4 rounded-sm border-[#1E2D4A] data-[state=checked]:bg-[#4F8EF7] data-[state=checked]:border-[#4F8EF7]"
                  />
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: config.color }}
                  />
                  <span>{config.label}</span>
                  <span className="text-[11px] text-[#475569]">({categoryCounts[cat] ?? 0})</span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Budget Range */}
        <div className="mb-5">
          <p className="mb-1 text-[12px] font-medium text-[#94A3B8]">Budget Range</p>
          <p className="mb-2 text-[13px] text-[#F8FAFC]">
            ${filterState.budgetMin.toLocaleString()} — ${filterState.budgetMax.toLocaleString()}
          </p>
          <Slider
            min={0}
            max={10000}
            step={500}
            value={[filterState.budgetMin, filterState.budgetMax]}
            onValueChange={([min, max]) => set({ budgetMin: min, budgetMax: max })}
            className="[&_[data-slot=slider-track]]:bg-[#151D35] [&_[data-slot=slider-range]]:bg-[#4F8EF7] [&_[data-slot=slider-thumb]]:border-[#4F8EF7] [&_[data-slot=slider-thumb]]:bg-white"
          />
        </div>

        {/* Duration */}
        <div className="mb-5">
          <p className="mb-2 text-[12px] font-medium text-[#94A3B8]">Duration</p>
          <RadioGroup
            value={filterState.duration ?? ""}
            onValueChange={(v) => set({ duration: v === "" ? null : (v as DurationFilter) })}
            className="grid grid-cols-2 gap-2"
          >
            {DURATION_OPTIONS.map((opt) => (
              <label
                key={opt}
                className="flex cursor-pointer items-center gap-2 text-[13px] text-[#94A3B8]"
              >
                <RadioGroupItem
                  value={opt}
                  className="border-[#1E2D4A] bg-[#151D35] data-[state=checked]:border-[#4F8EF7]"
                />
                {opt}
              </label>
            ))}
          </RadioGroup>
        </div>

        {/* Priority */}
        <div className="mb-5">
          <p className="mb-2 text-[12px] font-medium text-[#94A3B8]">Priority</p>
          <div className="flex flex-wrap gap-2">
            {PRIORITY_OPTIONS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => set({ priority: filterState.priority === p ? null : p })}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[12px] font-medium capitalize transition-colors",
                  p === "urgent"
                    ? filterState.priority === p
                      ? "border border-[#EF4444] bg-[#7F1D1D]/30 text-[#EF4444]"
                      : "border border-[#1E2D4A] bg-[#151D35] text-[#94A3B8] hover:border-[#2A3F6B]"
                    : filterState.priority === p
                      ? "border border-[#4F8EF7] bg-[#4F8EF7]/20 text-[#F8FAFC]"
                      : "border border-[#1E2D4A] bg-[#151D35] text-[#94A3B8] hover:border-[#2A3F6B]"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Preferred Tier */}
        <div className="mb-5">
          <p className="mb-2 text-[12px] font-medium text-[#94A3B8]">Preferred Tier</p>
          <div className="space-y-2">
            {TIERS.map((tier) => (
              <label
                key={tier}
                className="flex cursor-pointer items-center gap-2 text-[13px] text-[#F8FAFC]"
              >
                <Checkbox
                  checked={filterState.tiers.includes(tier)}
                  onCheckedChange={() => toggleTier(tier)}
                  className="h-4 w-4 rounded-sm border-[#1E2D4A] data-[state=checked]:bg-[#4F8EF7] data-[state=checked]:border-[#4F8EF7]"
                />
                {tier}
              </label>
            ))}
          </div>
        </div>

        <button
          type="button"
          className="h-[38px] w-full rounded-lg bg-[#4F8EF7] font-medium text-white transition-opacity hover:opacity-90"
        >
          Apply Filters
        </button>
        {activeCount > 0 && (
          <p className="mt-2 text-center text-[11px] text-[#475569]">({activeCount} active)</p>
        )}
      </div>
    </aside>
  );
}
