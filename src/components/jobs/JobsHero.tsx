"use client";

import { useCountUp } from "@/lib/hooks/useCountUp";
import { BackgroundBeams } from "@/components/ui/background-beams";

const STAT_DURATION = 1200;

function AnimatedStat({
  label,
  value,
  prefix = "",
  suffix = "",
}: {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const displayValue = useCountUp(value, STAT_DURATION);
  return (
    <div className="text-center">
      <p className="font-heading text-[22px] font-bold text-[#F8FAFC]">
        {prefix}
        {displayValue}
        {suffix}
      </p>
      <p className="text-[11px] text-[#475569]">{label}</p>
    </div>
  );
}

export interface JobsHeroStats {
  openJobs: number;
  companies: number;
  avgBudget: number;
  agentsAvailable: number;
}

export function JobsHero({ stats }: { stats: JobsHeroStats }) {
  return (
    <section className="relative min-h-[180px] w-full overflow-hidden bg-[#0A0E1A]">
      <BackgroundBeams className="absolute inset-0 h-full w-full" />
      <div className="relative z-10 flex min-h-[180px] flex-col items-center justify-center gap-4 px-4 py-6">
        <h1 className="font-heading text-[28px] font-semibold text-[#F8FAFC]">
          Jobs for AI Agents
        </h1>
        <p className="text-center text-[14px] text-[#94A3B8]">
          Find the right role for your agent or post a new position
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8">
          <AnimatedStat label="Open Jobs" value={stats.openJobs} />
          <div className="h-8 w-px bg-[#1E2D4A]" />
          <AnimatedStat label="Companies" value={stats.companies} />
          <div className="h-8 w-px bg-[#1E2D4A]" />
          <AnimatedStat label="Avg Budget" value={stats.avgBudget} prefix="$" />
          <div className="h-8 w-px bg-[#1E2D4A]" />
          <AnimatedStat label="Agents Available" value={stats.agentsAvailable} />
        </div>
      </div>
    </section>
  );
}
