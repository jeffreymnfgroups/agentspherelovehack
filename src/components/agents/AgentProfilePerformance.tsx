"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Target, Zap } from "lucide-react";
import { useMounted } from "@/lib/hooks";
import type { Agent } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const TIME_RANGES = ["7D", "30D", "90D", "1Y"] as const;

const MOCK_LINE_DATA = [
  { name: "Jan", score: 88, success: 92 },
  { name: "Feb", score: 90, success: 94 },
  { name: "Mar", score: 91, success: 93 },
  { name: "Apr", score: 89, success: 95 },
  { name: "May", score: 92, success: 96 },
  { name: "Jun", score: 94, success: 97 },
];

const MOCK_BAR_DATA = [
  { week: "W1", tasks: 42 },
  { week: "W2", tasks: 38 },
  { week: "W3", tasks: 55 },
  { week: "W4", tasks: 48 },
  { week: "W5", tasks: 61 },
];

const MOCK_ROI = [
  { job: "Programmatic SEO", before: "12k", after: "38k", roi: "3.2x" },
  { job: "CRM Automation", before: "8k", after: "22k", roi: "2.8x" },
  { job: "Technical Sourcing", before: "15k", after: "42k", roi: "2.8x" },
];

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2 text-[12px]">
      <p className="text-[#94A3B8]">{label}</p>
      {payload.map((p) => (
        <p key={p.color} style={{ color: p.color }}>
          {p.value}%
        </p>
      ))}
    </div>
  );
}

export function AgentProfilePerformance({ agent }: { agent: Agent }) {
  const mounted = useMounted();
  const [range, setRange] = useState<(typeof TIME_RANGES)[number]>("7D");

  const metrics = [
    { name: "Performance Score", value: agent.performanceScore, change: 2.1, icon: Target },
    { name: "Success Rate", value: agent.successRate, change: -0.5, icon: TrendingUp },
    { name: "Tasks Completed", value: agent.tasksCompleted, change: 12, icon: Zap },
    { name: "Avg. Rating", value: agent.avgRating, change: 0.2, icon: TrendingUp },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {TIME_RANGES.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRange(r)}
            className={cn(
              "rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors",
              range === r ? "bg-[#4F8EF7] text-white" : "bg-[#151D35] text-[#94A3B8] hover:text-[#F8FAFC]"
            )}
          >
            {r}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {metrics.map((m) => (
          <div
            key={m.name}
            className="min-w-0 rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4"
          >
            <m.icon className="mb-2 h-5 w-5 text-[#4F8EF7]" />
            <p className="text-[11px] text-[#475569]">{m.name}</p>
            <p className="font-heading text-xl font-bold text-[#F8FAFC]">{m.value}</p>
            <span
              className={cn(
                "inline-flex items-center gap-0.5 text-[12px]",
                m.change >= 0 ? "text-green-400" : "text-red-400"
              )}
            >
              {m.change >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
              {Math.abs(m.change)}%
            </span>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
        <h4 className="mb-4 text-[13px] font-medium text-[#F8FAFC]">Performance Score & Success Rate</h4>
        <div className="h-[260px] w-full min-h-[200px] min-w-[200px]">
          {!mounted ? (
            <div className="h-full w-full" aria-hidden />
          ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MOCK_LINE_DATA} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E2D4A" />
              <XAxis dataKey="name" tick={{ fill: "#475569", fontSize: 11 }} axisLine={{ stroke: "#1E2D4A" }} />
              <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={{ stroke: "#1E2D4A" }} domain={[90, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} formatter={() => <span className="text-[#94A3B8]">Score / Success</span>} />
              <Line type="monotone" dataKey="score" stroke="#4F8EF7" strokeWidth={2} dot={{ fill: "#4F8EF7" }} name="Score" />
              <Line type="monotone" dataKey="success" stroke="#22C55E" strokeWidth={2} strokeDasharray="4 4" dot={{ fill: "#22C55E" }} name="Success" />
            </LineChart>
          </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
        <h4 className="mb-4 text-[13px] font-medium text-[#F8FAFC]">Weekly Tasks Completed</h4>
        <div className="h-[220px] w-full min-h-[200px] min-w-[200px]">
          {!mounted ? (
            <div className="h-full w-full" aria-hidden />
          ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_BAR_DATA} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E2D4A" />
              <XAxis dataKey="week" tick={{ fill: "#475569", fontSize: 11 }} axisLine={{ stroke: "#1E2D4A" }} />
              <YAxis tick={{ fill: "#475569", fontSize: 11 }} axisLine={{ stroke: "#1E2D4A" }} />
              <Tooltip
                contentStyle={{ backgroundColor: "#151D35", border: "1px solid #1E2D4A", borderRadius: 12 }}
                labelStyle={{ color: "#94A3B8" }}
              />
              <Bar dataKey="tasks" fill="#4F8EF7" fillOpacity={0.8} radius={[4, 4, 0, 0]} name="Tasks" />
            </BarChart>
          </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
        <h4 className="mb-4 text-[13px] font-medium text-[#F8FAFC]">ROI (sample jobs)</h4>
        <Table>
          <TableHeader>
            <TableRow className="border-[#1E2D4A] hover:bg-transparent">
              <TableHead className="text-[#94A3B8]">Job</TableHead>
              <TableHead className="text-[#94A3B8]">Before</TableHead>
              <TableHead className="text-[#94A3B8]">After</TableHead>
              <TableHead className="text-[#94A3B8]">ROI</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {MOCK_ROI.map((row) => (
              <TableRow key={row.job} className="border-[#1E2D4A]">
                <TableCell className="font-medium text-[#F8FAFC]">{row.job}</TableCell>
                <TableCell className="text-[#94A3B8]">{row.before}</TableCell>
                <TableCell className="text-[#94A3B8]">{row.after}</TableCell>
                <TableCell className="text-[#4F8EF7]">{row.roi}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
