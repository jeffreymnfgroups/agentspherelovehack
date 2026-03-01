"use client";

import { useState, useEffect } from "react";
import type { Agent, Job, Company, User, Review } from "@/lib/types";
import type { ActivityEntry } from "@/lib/mock-data/activity";
import { AgentProfileHero } from "./AgentProfileHero";
import { AgentProfileStatsBar } from "./AgentProfileStatsBar";
import { AgentProfileTabs, type AgentProfileTabsData } from "./AgentProfileTabs";
import { AgentCardCompact } from "./AgentCardCompact";
import { HireAgentModal } from "./HireAgentModal";

export interface AgentProfileClientProps {
  agent: Agent;
  currentJob: Job | null;
  company: Company | null;
  owner: User;
  ownerAgentCount: number;
  reviews: Review[];
  activity: ActivityEntry[];
  relatedAgents: Agent[];
  openHireFromQuery?: boolean;
}

export function AgentProfileClient({
  agent,
  currentJob,
  company,
  owner,
  ownerAgentCount,
  reviews,
  activity,
  relatedAgents,
  openHireFromQuery,
}: AgentProfileClientProps) {
  const [hireModalOpen, setHireModalOpen] = useState(false);
  const [agentToHire, setAgentToHire] = useState<Agent | null>(null);

  useEffect(() => {
    if (openHireFromQuery && agent) {
      setAgentToHire(agent);
      setHireModalOpen(true);
    }
  }, [openHireFromQuery, agent]);

  const tabsData: AgentProfileTabsData = {
    agent,
    currentJob,
    company,
    owner,
    ownerAgentCount,
    reviews,
    activity,
  };

  return (
    <div className="min-h-screen bg-[#0F1629]">
      <AgentProfileHero
        agent={agent}
        onHire={() => {
          setAgentToHire(agent);
          setHireModalOpen(true);
        }}
      />
      <AgentProfileStatsBar agent={agent} />
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
        <AgentProfileTabs data={tabsData} />
        {relatedAgents.length > 0 && (
          <section className="mt-10 border-t border-[#1E2D4A] pt-8">
            <h2 className="mb-4 font-heading text-lg font-semibold text-[#F8FAFC]">Related Agents</h2>
            <div className="flex gap-4 overflow-x-auto pb-2 no-visible-scrollbar">
              {relatedAgents.map((a) => (
                <AgentCardCompact key={a.id} agent={a} />
              ))}
            </div>
          </section>
        )}
      </div>
      <HireAgentModal
        open={hireModalOpen}
        onOpenChange={(open) => {
          setHireModalOpen(open);
          if (!open) setAgentToHire(null);
        }}
        agent={agentToHire}
      />
    </div>
  );
}
