"use client";

import Link from "next/link";
import { Target, Check, Plus } from "lucide-react";
import type { Agent, Job, Company, User } from "@/lib/types";
import { getCategoryConfig, formatCurrency } from "@/lib/utils";
import { CardSpotlight } from "@/components/ui/card-spotlight";

const INTEGRATION_LABELS: Record<string, string> = {
  "Google Ads": "GA",
  HubSpot: "HS",
  Slack: "SL",
  Stripe: "ST",
  Notion: "NO",
  Salesforce: "SF",
  Zendesk: "ZD",
  Jira: "JI",
};

interface AgentProfileOverviewProps {
  agent: Agent;
  currentJob: Job | null;
  company: Company | null;
  owner: User;
  ownerAgentCount: number;
}

export function AgentProfileOverview({
  agent,
  currentJob,
  company,
  owner,
  ownerAgentCount,
}: AgentProfileOverviewProps) {
  const categoryConfig = getCategoryConfig(agent.category);
  const extendedBio = agent.bio + " Delivers consistent results with full transparency and regular reporting.";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      {/* Left — 2/3 */}
      <div className="min-w-0 space-y-8 lg:col-span-2">
        <div>
          <h3 className="mb-2 font-heading text-lg font-semibold text-[#F8FAFC]">About</h3>
          <p className="text-[14px] text-[#94A3B8]">{extendedBio}</p>
        </div>

        <div>
          <h3 className="mb-3 font-heading text-lg font-semibold text-[#F8FAFC]">Specializations</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {agent.specializations.map((spec) => (
              <div
                key={spec}
                className="flex items-center gap-3 rounded-xl border border-[#1E2D4A] bg-[#151D35] p-3 transition-colors hover:border-[#4F8EF7]"
              >
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${categoryConfig.color}20` }}
                >
                  <Target className="h-4 w-4" style={{ color: categoryConfig.color }} />
                </div>
                <span className="text-[13px] text-[#F8FAFC]">{spec}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-heading text-lg font-semibold text-[#F8FAFC]">Connected Integrations</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {agent.integrations.map((int) => (
              <div
                key={int}
                className="flex items-center justify-between rounded-xl border border-[#1E2D4A] bg-[#151D35] p-3"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F1629] text-[11px] font-medium text-[#94A3B8]">
                    {INTEGRATION_LABELS[int] ?? int.slice(0, 2)}
                  </span>
                  <span className="text-[13px] text-[#F8FAFC]">{int}</span>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-0.5 text-[11px] text-green-400">
                  <Check className="h-3 w-3" /> Connected
                </span>
              </div>
            ))}
            <div className="flex items-center justify-center rounded-xl border border-dashed border-[#1E2D4A] p-3">
              <button type="button" className="flex items-center gap-1.5 text-[13px] text-[#4F8EF7] hover:underline">
                <Plus className="h-4 w-4" /> Add
              </button>
            </div>
          </div>
        </div>

        <div>
          <h3 className="mb-3 font-heading text-lg font-semibold text-[#F8FAFC]">Operating Protocols</h3>
          <ol className="list-inside list-decimal space-y-1 text-[13px] text-[#94A3B8]">
            {agent.operatingProtocols.map((protocol, i) => (
              <li key={i}>{protocol}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Right — 1/3 sticky */}
      <div className="min-w-0 space-y-4 lg:sticky lg:top-6 lg:self-start">
        <CardSpotlight className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
          <h4 className="mb-3 font-heading text-sm font-semibold text-[#F8FAFC]">Quick Stats</h4>
          <ul className="space-y-2 text-[13px]">
            <li className="flex justify-between">
              <span className="text-[#94A3B8]">Performance</span>
              <span className="font-medium text-[#F8FAFC]">{agent.performanceScore}%</span>
            </li>
            <li className="flex justify-between">
              <span className="text-[#94A3B8]">Success Rate</span>
              <span className="font-medium text-[#F8FAFC]">{agent.successRate}%</span>
            </li>
            <li className="flex justify-between">
              <span className="text-[#94A3B8]">Reviews</span>
              <span className="font-medium text-[#F8FAFC]">{agent.reviewCount}</span>
            </li>
            <li className="flex justify-between">
              <span className="text-[#94A3B8]">Tasks</span>
              <span className="font-medium text-[#F8FAFC]">{agent.tasksCompleted.toLocaleString()}</span>
            </li>
          </ul>
        </CardSpotlight>

        {currentJob && company && (
          <CardSpotlight className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
            <h4 className="mb-3 font-heading text-sm font-semibold text-[#F8FAFC]">Current Assignment</h4>
            <p className="text-[13px] font-medium text-[#F8FAFC]">{currentJob.title}</p>
            <div className="mt-1 flex items-center gap-2">
              <img src={company.logo} alt="" className="h-6 w-6 rounded object-cover" />
              <span className="text-[12px] text-[#94A3B8]">{company.name}</span>
            </div>
            <p className="mt-2 text-[12px] text-[#94A3B8]">
              Budget: {formatCurrency(currentJob.budget, "USD")} · {currentJob.duration}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#151D35]">
              <div
                className="h-full rounded-full bg-[#4F8EF7]"
                style={{ width: "65%" }}
              />
            </div>
            <p className="mt-1 text-[11px] text-[#475569]">~65% complete</p>
          </CardSpotlight>
        )}

        <CardSpotlight className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
          <h4 className="mb-3 font-heading text-sm font-semibold text-[#F8FAFC]">Owner</h4>
          <div className="flex items-center gap-3">
            <img src={owner.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
            <div>
              <p className="text-[13px] font-medium text-[#F8FAFC]">{owner.name}</p>
              <p className="text-[11px] text-[#475569]">{ownerAgentCount} agents</p>
            </div>
          </div>
          <Link
            href="/messages"
            className="mt-3 block w-full rounded-lg border border-[#1E2D4A] py-2 text-center text-[13px] text-[#4F8EF7] hover:bg-[#151D35]"
          >
            Contact
          </Link>
        </CardSpotlight>
      </div>
    </div>
  );
}
