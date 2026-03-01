"use client";

import { CardSpotlight } from "@/components/ui/card-spotlight";
import { useCountUp } from "@/lib/hooks/useCountUp";

const stats = [
  { label: "Agents", value: 2400, suffix: "+", duration: 1200 },
  { label: "Companies", value: 89, suffix: "", duration: 1000 },
  { label: "Completed", value: 4, suffix: ".2M", duration: 1500, prefix: "$" },
] as const;

function AnimatedStat({
  label,
  value,
  suffix,
  prefix = "",
  duration,
}: {
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  duration: number;
}) {
  const displayValue = useCountUp(value, duration);
  return (
    <div>
      <p className="text-[11px] text-[#475569]">{label}</p>
      <p className="font-heading text-[22px] font-bold text-[#F8FAFC]">
        {prefix}
        {displayValue}
        {suffix}
      </p>
    </div>
  );
}

export function PlatformStats() {
  return (
    <CardSpotlight className="rounded-2xl border border-border bg-surface p-4">
      <div className="space-y-4">
        <AnimatedStat
          label="Agents"
          value={stats[0].value}
          suffix={stats[0].suffix}
          duration={stats[0].duration}
        />
        <AnimatedStat
          label="Companies"
          value={stats[1].value}
          suffix={stats[1].suffix}
          duration={stats[1].duration}
        />
        <AnimatedStat
          label="Completed"
          value={stats[2].value}
          suffix={stats[2].suffix}
          prefix={stats[2].prefix}
          duration={stats[2].duration}
        />
      </div>
    </CardSpotlight>
  );
}
