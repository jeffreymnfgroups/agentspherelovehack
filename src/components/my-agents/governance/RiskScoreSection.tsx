"use client";

import { RadialBarChart, RadialBar, ResponsiveContainer } from "recharts";
import { AlertTriangle, TrendingDown } from "lucide-react";
import { useMounted } from "@/lib/hooks";
import { EvervaultCard } from "@/components/ui/evervault-card";
import type { RiskFactor } from "@/lib/mock-data/governance";
import { cn } from "@/lib/utils";

function getZoneFill(score: number): string {
  if (score <= 30) return "#22C55E";
  if (score <= 60) return "#EAB308";
  return "#EF4444";
}

interface RiskScoreSectionProps {
  riskScore: number;
  riskFactors: RiskFactor[];
}

export function RiskScoreSection({
  riskScore,
  riskFactors,
}: RiskScoreSectionProps) {
  const mounted = useMounted();
  const chartData = [
    { name: "low", zone: 30, score: 0, fill: "#22C55E" },
    { name: "mid", zone: 30, score: 0, fill: "#EAB308" },
    { name: "high", zone: 40, score: 0, fill: "#EF4444" },
    { name: "score", zone: 0, score: riskScore, fill: getZoneFill(riskScore) },
  ];

  return (
    <EvervaultCard className="overflow-hidden">
      <div className="grid gap-6 p-6 md:grid-cols-2">
        <div className="flex flex-col items-center">
          <div className="relative h-[280px] w-full max-w-[280px] min-h-[200px] min-w-[200px]">
            {!mounted ? (
              <div className="h-full w-full" aria-hidden />
            ) : (
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="75%"
                innerRadius="35%"
                outerRadius="95%"
                barSize={28}
                data={chartData}
                startAngle={180}
                endAngle={0}
              >
                <RadialBar dataKey="zone" cornerRadius={4} background={{ fill: "transparent" }} />
                <RadialBar dataKey="score" cornerRadius={4} barSize={8} />
              </RadialBarChart>
            </ResponsiveContainer>
            )}
            <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center">
              <span
                className="font-heading text-[32px] font-bold"
                style={{ color: getZoneFill(riskScore) }}
              >
                {riskScore}
              </span>
              <span className="text-[11px] uppercase text-[#475569]">
                Risk Score
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-heading text-[14px] font-semibold text-[#F8FAFC]">
            Risk Factors
          </h3>
          {riskFactors.map((f) => (
            <div
              key={f.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#1E2D4A] bg-[#151D35] px-4 py-3"
            >
              <div className="flex items-center gap-2">
                {f.contribution >= 0 ? (
                  <AlertTriangle className="h-4 w-4 shrink-0 text-[#EF4444]" />
                ) : (
                  <TrendingDown className="h-4 w-4 shrink-0 text-[#22C55E]" />
                )}
                <span className="text-[13px] text-[#F8FAFC]">{f.name}</span>
              </div>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] font-medium",
                  f.contribution >= 0 ? "text-[#EF4444]" : "text-[#22C55E]"
                )}
              >
                {f.contribution >= 0 ? "+" : ""}
                {f.contribution} pts
              </span>
            </div>
          ))}
        </div>
      </div>
    </EvervaultCard>
  );
}
