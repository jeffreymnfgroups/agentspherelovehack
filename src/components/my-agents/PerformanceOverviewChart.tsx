"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useMounted } from "@/lib/hooks";

const DATE_RANGES = ["7D", "30D", "90D"] as const;

const MOCK_DATA = [
  { name: "W1", performance: 88, successRate: 92 },
  { name: "W2", performance: 85, successRate: 90 },
  { name: "W3", performance: 91, successRate: 94 },
  { name: "W4", performance: 89, successRate: 91 },
  { name: "W5", performance: 93, successRate: 96 },
];

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2 text-[13px]">
      <p className="mb-1 font-medium text-[#F8FAFC]">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-[#94A3B8]">
          {p.name}: {p.value}%
        </p>
      ))}
    </div>
  );
}

export function PerformanceOverviewChart() {
  const mounted = useMounted();
  const [range, setRange] = useState<(typeof DATE_RANGES)[number]>("30D");

  return (
    <div className="rounded-2xl border border-[#1E2D4A] bg-transparent p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading text-[16px] font-semibold text-[#F8FAFC]">
          Performance Overview
        </h3>
        <div className="flex rounded-lg border border-[#1E2D4A] p-0.5">
          {DATE_RANGES.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={`rounded-md px-3 py-1.5 text-[12px] font-medium transition-colors ${
                range === r
                  ? "bg-[#1E2D4A] text-[#F8FAFC]"
                  : "text-[#475569] hover:text-[#94A3B8]"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="h-[260px] w-full min-h-[200px] min-w-[200px]">
        {!mounted ? (
          <div className="h-full w-full" aria-hidden />
        ) : (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={MOCK_DATA}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1E2D4A"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              tick={{ fill: "#475569", fontSize: 12 }}
              axisLine={{ stroke: "#1E2D4A" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#475569", fontSize: 12 }}
              axisLine={{ stroke: "#1E2D4A" }}
              tickLine={false}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              content={() => (
                <div className="mt-2 flex justify-center gap-6">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{ backgroundColor: "#4F8EF7" }}
                    />
                    <span className="text-[13px] text-[#94A3B8]">
                      Performance
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-sm"
                      style={{
                        backgroundColor: "rgba(79, 142, 247, 0.35)",
                      }}
                    />
                    <span className="text-[13px] text-[#94A3B8]">
                      Success Rate
                    </span>
                  </div>
                </div>
              )}
            />
            <Bar
              dataKey="performance"
              name="Performance"
              fill="#4F8EF7"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="successRate"
              name="Success Rate"
              fill="rgba(79, 142, 247, 0.35)"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
