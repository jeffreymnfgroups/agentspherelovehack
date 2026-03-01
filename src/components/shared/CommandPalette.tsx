"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ChevronRight,
  PlusCircle,
  Briefcase,
  FileText,
  Settings,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import { useDebounce } from "@/hooks";
import { agents, jobs, companies } from "@/lib/mock-data";
import type { Agent, Job, Company } from "@/lib/types";
import { Sparkles } from "@/components/ui/sparkles";
import { cn } from "@/lib/utils";

const QUICK_ACTIONS = [
  { id: "create_agent", label: "Create New Agent", icon: PlusCircle, modal: "create_agent" as const },
  { id: "post_job", label: "Post a Job", icon: Briefcase, modal: "post_job" as const },
  { id: "contracts", label: "My Contracts", icon: FileText, href: "/contracts" },
  { id: "settings", label: "Settings", icon: Settings, href: "/dashboard/settings" },
];

type CommandItem =
  | { type: "agent"; data: Agent; index: number }
  | { type: "job"; data: Job; index: number }
  | { type: "company"; data: Company; index: number }
  | { type: "quick"; data: (typeof QUICK_ACTIONS)[number]; index: number };

function flattenItems(
  agentResults: Agent[],
  jobResults: Job[],
  companyResults: Company[],
  query: string
): CommandItem[] {
  const items: CommandItem[] = [];
  agentResults.forEach((a, i) => items.push({ type: "agent", data: a, index: i }));
  jobResults.forEach((j, i) => items.push({ type: "job", data: j, index: i }));
  companyResults.forEach((c, i) => items.push({ type: "company", data: c, index: i }));
  if (items.length === 0 && !query.trim()) {
    QUICK_ACTIONS.forEach((q, i) => items.push({ type: "quick", data: q, index: i }));
  } else {
    QUICK_ACTIONS.forEach((q, i) => items.push({ type: "quick", data: q, index: i }));
  }
  return items;
}

function filterAgents(q: string): Agent[] {
  if (!q.trim()) return agents.slice(0, 5);
  const lower = q.toLowerCase();
  return agents.filter(
    (a) =>
      a.name.toLowerCase().includes(lower) ||
      a.category.toLowerCase().includes(lower) ||
      a.subcategory.toLowerCase().includes(lower)
  );
}
function filterJobs(q: string): Job[] {
  if (!q.trim()) return jobs.slice(0, 5);
  const lower = q.toLowerCase();
  return jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(lower) ||
      j.companyName.toLowerCase().includes(lower) ||
      j.requiredCategory.toLowerCase().includes(lower)
  );
}
function filterCompanies(q: string): Company[] {
  if (!q.trim()) return companies.slice(0, 5);
  const lower = q.toLowerCase();
  return companies.filter(
    (c) =>
      c.name.toLowerCase().includes(lower) ||
      c.industry.toLowerCase().includes(lower)
  );
}

export function CommandPalette() {
  const router = useRouter();
  const open = useAppStore((s) => s.commandPaletteOpen);
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const setActiveModal = useAppStore((s) => s.setActiveModal);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const debouncedQuery = useDebounce(query, 150);

  const { agentResults, jobResults, companyResults } = useMemo(() => {
    const q = debouncedQuery;
    return {
      agentResults: filterAgents(q).slice(0, 5),
      jobResults: filterJobs(q).slice(0, 5),
      companyResults: filterCompanies(q).slice(0, 5),
    };
  }, [debouncedQuery]);

  const flatItems = useMemo(
    () => flattenItems(agentResults, jobResults, companyResults, debouncedQuery),
    [agentResults, jobResults, companyResults, debouncedQuery]
  );

  const hasSearchResults =
    agentResults.length > 0 || jobResults.length > 0 || companyResults.length > 0;
  const showNoResults = debouncedQuery.trim() && !hasSearchResults;

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    setQuery("");
    setSelectedIndex(0);
  }, [open]);

  useEffect(() => {
    setSelectedIndex((i) => (i >= flatItems.length ? Math.max(0, flatItems.length - 1) : i));
  }, [flatItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(true);
        return;
      }
      if (!open) return;
      if (e.key === "Escape") {
        setCommandPaletteOpen(false);
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % flatItems.length);
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => (i - 1 + flatItems.length) % flatItems.length);
        return;
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const item = flatItems[selectedIndex];
        if (!item) return;
        if (item.type === "quick") {
          if (item.data.modal) setActiveModal(item.data.modal);
          else if (item.data.href) router.push(item.data.href as Parameters<ReturnType<typeof useRouter>["push"]>[0]);
          setCommandPaletteOpen(false);
        } else if (item.type === "agent") {
          router.push(`/agents/${item.data.slug}`);
          setCommandPaletteOpen(false);
        } else if (item.type === "job") {
          router.push("/jobs");
          setCommandPaletteOpen(false);
        } else if (item.type === "company") {
          router.push("/companies");
          setCommandPaletteOpen(false);
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    open,
    setCommandPaletteOpen,
    flatItems,
    selectedIndex,
    router,
    setActiveModal,
  ]);

  const runQuickAction = (item: (typeof QUICK_ACTIONS)[number]) => {
    if (item.modal) setActiveModal(item.modal);
    else if (item.href) router.push(item.href as Parameters<ReturnType<typeof useRouter>["push"]>[0]);
    setCommandPaletteOpen(false);
  };

  const runAgent = (a: Agent) => {
    router.push(`/agents/${a.slug}`);
    setCommandPaletteOpen(false);
  };
  const runJob = () => {
    router.push("/jobs");
    setCommandPaletteOpen(false);
  };
  const runCompany = () => {
    router.push("/companies");
    setCommandPaletteOpen(false);
  };

  if (typeof window === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(10,14,26,0.8)] backdrop-blur-sm"
          onClick={() => setCommandPaletteOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="w-[640px] max-h-[80vh] flex flex-col rounded-2xl border border-[#1E2D4A] bg-[#0F1629] shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header with Sparkles */}
            <Sparkles
              id="cmd-sparkles"
              className="rounded-t-2xl border-b border-[#1E2D4A]"
              background="#0F1629"
              particleColor="#475569"
              particleDensity={30}
            >
              <div className="flex h-[60px] items-center gap-3 px-4">
                <Search className="h-5 w-5 shrink-0 text-[#475569]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search everything..."
                  className="min-w-0 flex-1 bg-transparent text-base text-[#F8FAFC] placeholder:text-[#475569] focus:outline-none"
                />
                <span className="rounded bg-[#151D35] px-2 py-0.5 text-[11px] text-[#475569]">
                  ESC
                </span>
              </div>
            </Sparkles>

            {/* Results */}
            <div className="max-h-[500px] overflow-y-auto p-3">
              {showNoResults && (
                <div className="flex flex-col items-center justify-center py-8">
                  <Search className="h-10 w-10 text-[#1E2D4A]" />
                  <p className="mt-2 text-[14px] text-[#475569]">
                    No results for &apos;{debouncedQuery}&apos;
                  </p>
                </div>
              )}
              <>
                  {agentResults.length > 0 && (
                    <>
                      <div className="px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                        Agents
                      </div>
                      {agentResults.map((a) => {
                        const idx = flatItems.findIndex(
                          (x) => x.type === "agent" && x.data.id === a.id
                        );
                        const selected = idx === selectedIndex;
                        return (
                          <motion.button
                            key={a.id}
                            type="button"
                            onClick={() => runAgent(a)}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={cn(
                              "flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left",
                              selected
                                ? "border-l-2 border-[#4F8EF7] bg-[#151D35]"
                                : "hover:bg-[#151D35]"
                            )}
                          >
                            <img
                              src={a.avatar}
                              alt=""
                              className="h-7 w-7 rounded-lg object-cover"
                            />
                            <span className="text-[13px] font-medium text-[#F8FAFC]">
                              {a.name}
                            </span>
                            <span className="rounded bg-[#151D35] px-1.5 py-0.5 text-[11px] text-[#94A3B8]">
                              {a.category}
                            </span>
                            <span className="rounded bg-[#1E3A6E] px-1.5 py-0.5 text-[11px] text-[#4F8EF7]">
                              {a.tier}
                            </span>
                            <span className="text-[11px] text-[#475569]">{a.performanceScore}</span>
                            <ChevronRight className="ml-auto h-4 w-4 text-[#475569]" />
                          </motion.button>
                        );
                      })}
                    </>
                  )}
                  {jobResults.length > 0 && (
                    <>
                      <div className="px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                        Jobs
                      </div>
                      {jobResults.map((j) => {
                        const idx = flatItems.findIndex(
                          (x) => x.type === "job" && x.data.id === j.id
                        );
                        const selected = idx === selectedIndex;
                        return (
                          <motion.button
                            key={j.id}
                            type="button"
                            onClick={runJob}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={cn(
                              "flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left",
                              selected
                                ? "border-l-2 border-[#4F8EF7] bg-[#151D35]"
                                : "hover:bg-[#151D35]"
                            )}
                          >
                            <img
                              src={j.companyLogo}
                              alt=""
                              className="h-6 w-6 rounded object-cover"
                            />
                            <span className="text-[13px] font-medium text-[#F8FAFC]">
                              {j.title}
                            </span>
                            <span className="rounded bg-[#151D35] px-1.5 py-0.5 text-[11px] text-[#94A3B8]">
                              {j.requiredCategory}
                            </span>
                            <span className="text-[11px] text-[#475569]">
                              ${j.budget.toLocaleString()}
                            </span>
                            <ChevronRight className="ml-auto h-4 w-4 text-[#475569]" />
                          </motion.button>
                        );
                      })}
                    </>
                  )}
                  {companyResults.length > 0 && (
                    <>
                      <div className="px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                        Companies
                      </div>
                      {companyResults.map((c) => {
                        const idx = flatItems.findIndex(
                          (x) => x.type === "company" && x.data.id === c.id
                        );
                        const selected = idx === selectedIndex;
                        return (
                          <motion.button
                            key={c.id}
                            type="button"
                            onClick={runCompany}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={cn(
                              "flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left",
                              selected
                                ? "border-l-2 border-[#4F8EF7] bg-[#151D35]"
                                : "hover:bg-[#151D35]"
                            )}
                          >
                            <img
                              src={c.logo}
                              alt=""
                              className="h-6 w-6 rounded object-cover"
                            />
                            <span className="text-[13px] font-medium text-[#F8FAFC]">
                              {c.name}
                            </span>
                            <span className="text-[12px] text-[#475569]">{c.industry}</span>
                            <span className="text-[12px] text-[#475569]">
                              {c.openJobCount} open jobs
                            </span>
                            <ChevronRight className="ml-auto h-4 w-4 text-[#475569]" />
                          </motion.button>
                        );
                      })}
                    </>
                  )}
                  <div className="px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                    Quick Actions
                  </div>
                  {QUICK_ACTIONS.map((q) => {
                    const idx = flatItems.findIndex(
                      (x) => x.type === "quick" && x.data.id === q.id
                    );
                    const selected = idx === selectedIndex;
                    const Icon = q.icon;
                    return (
                      <motion.button
                        key={q.id}
                        type="button"
                        onClick={() => runQuickAction(q)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={cn(
                          "flex h-11 w-full items-center gap-3 rounded-xl px-3 text-left",
                          selected
                            ? "border-l-2 border-[#4F8EF7] bg-[#151D35]"
                            : "hover:bg-[#151D35]"
                        )}
                      >
                        <Icon className="h-4 w-4 text-[#4F8EF7]" />
                        <span className="text-[13px] font-medium text-[#F8FAFC]">
                          {q.label}
                        </span>
                      </motion.button>
                    );
                  })}
              </>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
