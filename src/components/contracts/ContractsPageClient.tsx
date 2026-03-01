"use client";

import { useState, useMemo } from "react";
import { Search, FileText } from "lucide-react";
import type { Contract, ContractStatus } from "@/lib/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ContractsList } from "./ContractsList";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "amount_high", label: "Amount (high–low)" },
  { value: "amount_low", label: "Amount (low–high)" },
  { value: "status", label: "Status" },
] as const;

type SortValue = (typeof SORT_OPTIONS)[number]["value"];

const STATUS_FILTERS: { value: "all" | ContractStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
  { value: "disputed", label: "Disputed" },
];

interface ContractsPageClientProps {
  contracts: Contract[];
}

export function ContractsPageClient({ contracts }: ContractsPageClientProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ContractStatus>("all");
  const [sortBy, setSortBy] = useState<SortValue>("newest");

  const filteredAndSorted = useMemo(() => {
    let list = [...contracts];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.companyName.toLowerCase().includes(q) ||
          c.agentName.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== "all") {
      list = list.filter((c) => c.status === statusFilter);
    }
    if (sortBy === "newest") {
      list.sort(
        (a, b) =>
          new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
      );
    } else if (sortBy === "oldest") {
      list.sort(
        (a, b) =>
          new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
      );
    } else if (sortBy === "amount_high") {
      list.sort((a, b) => b.amount - a.amount);
    } else if (sortBy === "amount_low") {
      list.sort((a, b) => a.amount - b.amount);
    } else if (sortBy === "status") {
      const order: ContractStatus[] = [
        "active",
        "pending",
        "completed",
        "disputed",
      ];
      list.sort(
        (a, b) => order.indexOf(a.status) - order.indexOf(b.status)
      );
    }
    return list;
  }, [contracts, search, statusFilter, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569]"
            strokeWidth={2}
          />
          <input
            type="search"
            placeholder="Search by company or agent…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#1E2D4A] bg-[#0F1629] py-2.5 pl-10 pr-4 text-[14px] text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#2A3F6B] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setStatusFilter(value)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors",
                statusFilter === value
                  ? "bg-[#1E2D4A] text-[#F8FAFC]"
                  : "bg-[#151D35] text-[#94A3B8] hover:text-[#F8FAFC]"
              )}
            >
              {label}
            </button>
          ))}
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortValue)}>
            <SelectTrigger className="h-9 w-[160px] border-[#1E2D4A] bg-[#0F1629] text-[#F8FAFC]">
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

      <div className="rounded-2xl border border-border bg-surface overflow-hidden">
        {filteredAndSorted.length === 0 ? (
          <EmptyState
            icon={<FileText className="h-12 w-12" />}
            title="No contracts match your filters"
            description="Try adjusting your search or status filter."
            actionLabel="Clear filters"
            onAction={() => {
              setSearch("");
              setStatusFilter("all");
            }}
          />
        ) : (
          <ContractsList contracts={filteredAndSorted} />
        )}
      </div>
    </div>
  );
}
