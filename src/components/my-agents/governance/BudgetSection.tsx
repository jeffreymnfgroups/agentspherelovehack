"use client";

import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Slider } from "@/components/ui/slider";
import { useMounted } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { EvervaultCard } from "@/components/ui/evervault-card";
import type { GovernanceBudget } from "@/lib/mock-data/governance";
import { cn } from "@/lib/utils";

const BAR_FILL = (pct: number) => {
  if (pct > 90) return "#EF4444";
  if (pct > 75) return "#EAB308";
  return "#4F8EF7";
};

interface BudgetSectionProps {
  budget: GovernanceBudget;
}

export function BudgetSection({ budget: initialBudget }: BudgetSectionProps) {
  const mounted = useMounted();
  const [budget, setBudget] = useState(initialBudget);
  const [capInput, setCapInput] = useState(String(budget.cap));
  const [saved, setSaved] = useState(false);

  const pct = Math.min(100, Math.round((budget.used / budget.cap) * 100));
  const fillColor = BAR_FILL(pct);

  const handleSaveCap = () => {
    const n = parseInt(capInput, 10);
    if (!Number.isNaN(n) && n > 0) {
      setBudget((b) => ({ ...b, cap: n }));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const pieData = budget.breakdown.map((d, i) => ({
    ...d,
    fill: i === 0 ? "#4F8EF7" : `#1E2D4A`,
  }));

  return (
    <EvervaultCard className="overflow-hidden">
      <div className="p-6">
        <h2 className="mb-6 font-heading text-[16px] font-semibold text-[#F8FAFC]">
          Budget Management
        </h2>

        <div className="space-y-6">
          <div>
            <div className="mb-2 flex items-center justify-between text-[13px] text-[#94A3B8]">
              <span>
                Used ${budget.used} of ${budget.cap}
              </span>
              <span>{pct}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[#151D35]">
              <div
                className="h-full rounded-full transition-[width]"
                style={{ width: `${pct}%`, backgroundColor: fillColor }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label className="mb-1 block text-[11px] text-[#475569]">
                Budget cap
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={capInput}
                  onChange={(e) => setCapInput(e.target.value)}
                  className="w-28 rounded-lg border border-[#1E2D4A] bg-[#151D35] px-3 py-2 text-[13px] text-[#F8FAFC] focus:border-[#4F8EF7] focus:outline-none"
                  placeholder="$1000"
                />
                <Button
                  type="button"
                  size="sm"
                  className="bg-[#4F8EF7] hover:opacity-90"
                  onClick={handleSaveCap}
                >
                  {saved ? "Saved" : "Save"}
                </Button>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-[13px] text-[#94A3B8]">
                Alert me at {budget.alertThresholdPercent}%
              </label>
            </div>
            <Slider
              min={60}
              max={90}
              step={5}
              value={[budget.alertThresholdPercent]}
              onValueChange={([v]) =>
                setBudget((b) => ({ ...b, alertThresholdPercent: v ?? 75 }))
              }
              className="w-full max-w-xs"
            />
          </div>

          <div>
            <p className="mb-3 text-[13px] text-[#94A3B8]">
              Spending breakdown
            </p>
            <div className="flex items-center gap-6">
              <div className="h-[180px] w-[180px] min-h-[180px] min-w-[180px] shrink-0">
                {!mounted ? (
                  <div className="h-full w-full" aria-hidden />
                ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={70}
                      paddingAngle={2}
                    >
                      {pieData.map((entry, i) => (
                        <Cell key={entry.name} fill={entry.fill} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                )}
              </div>
              <div className="space-y-1 text-[12px]">
                {budget.breakdown.map((d) => (
                  <div
                    key={d.name}
                    className="flex items-center gap-2 text-[#94A3B8]"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor:
                          d === budget.breakdown[0] ? "#4F8EF7" : "#1E2D4A",
                      }}
                    />
                    {d.name}: ${d.value}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </EvervaultCard>
  );
}
