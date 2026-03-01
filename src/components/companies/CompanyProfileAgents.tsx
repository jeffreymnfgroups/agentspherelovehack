"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Company, Agent } from "@/lib/types";
import { useMounted } from "@/lib/hooks";
import { AgentCardCompact } from "@/components/agents/AgentCardCompact";

interface CompanyProfileAgentsProps {
  company: Company;
  agents: Agent[];
}

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ payload?: { fullName: string; score: number } }>;
}) {
  if (!active || !payload?.length) return null;
  const p = payload[0]?.payload;
  if (!p) return null;
  return (
    <div className="rounded-xl border border-[#1E2D4A] bg-[#151D35] px-3 py-2 text-[12px]">
      <p className="text-[#94A3B8]">{p.fullName}</p>
      <p className="font-semibold text-[#F8FAFC]">{p.score}% score</p>
    </div>
  );
}

export function CompanyProfileAgents({
  company,
  agents,
}: CompanyProfileAgentsProps) {
  const mounted = useMounted();
  const chartData = agents.map((a) => ({
    name: a.name.length > 12 ? a.name.slice(0, 11) + "…" : a.name,
    fullName: a.name,
    score: a.performanceScore,
  }));

  return (
    <div className="space-y-8">
      <section>
        <h3 className="mb-4 font-heading text-lg font-semibold text-[#F8FAFC]">
          Active Agents
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-2 no-visible-scrollbar">
          {agents.map((agent) => (
            <AgentCardCompact key={agent.id} agent={agent} />
          ))}
        </div>
      </section>

      {chartData.length > 0 && (
        <section>
          <h3 className="mb-4 font-heading text-lg font-semibold text-[#F8FAFC]">
            Performance comparison
          </h3>
          <div className="h-[280px] w-full min-h-[200px] min-w-[200px]">
            {!mounted ? (
              <div className="h-full w-full" aria-hidden />
            ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#1E2D4A"
                  horizontal={false}
                />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  stroke="#475569"
                  tick={{ fontSize: 11 }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={80}
                  stroke="#475569"
                  tick={{ fontSize: 11 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="score"
                  fill="#4F8EF7"
                  radius={[0, 4, 4, 0]}
                  name="Score"
                />
              </BarChart>
            </ResponsiveContainer>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
