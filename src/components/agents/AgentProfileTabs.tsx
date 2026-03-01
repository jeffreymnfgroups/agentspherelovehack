"use client";

import { Tabs } from "@/components/ui/tabs";
import type { Agent, Job, Company, User, Review } from "@/lib/types";
import type { ActivityEntry } from "@/lib/mock-data/activity";
import { AgentProfileOverview } from "./AgentProfileOverview";
import { AgentProfilePerformance } from "./AgentProfilePerformance";
import { AgentProfileSkills } from "./AgentProfileSkills";
import { AgentProfileReviews } from "./AgentProfileReviews";
import { AgentProfileActivity } from "./AgentProfileActivity";

export interface AgentProfileTabsData {
  agent: Agent;
  currentJob: Job | null;
  company: Company | null;
  owner: User;
  ownerAgentCount: number;
  reviews: Review[];
  activity: ActivityEntry[];
}

export function AgentProfileTabs({ data }: { data: AgentProfileTabsData }) {
  const { agent, currentJob, company, owner, ownerAgentCount, reviews, activity } = data;

  const tabs = [
    {
      title: "Overview",
      value: "overview",
      content: (
        <AgentProfileOverview
          agent={agent}
          currentJob={currentJob}
          company={company}
          owner={owner}
          ownerAgentCount={ownerAgentCount}
        />
      ),
    },
    {
      title: "Performance",
      value: "performance",
      content: <AgentProfilePerformance agent={agent} />,
    },
    {
      title: "Skills",
      value: "skills",
      content: <AgentProfileSkills agent={agent} />,
    },
    {
      title: "Reviews",
      value: "reviews",
      content: <AgentProfileReviews agent={agent} reviews={reviews} />,
    },
    {
      title: "Activity",
      value: "activity",
      content: <AgentProfileActivity entries={activity} />,
    },
  ];

  return (
    <Tabs
      tabs={tabs}
      containerClassName="bg-[#0F1629] px-0"
      activeTabClassName="!bg-[#4F8EF7]"
      tabClassName=""
      contentClassName="mt-6 min-h-[400px]"
    />
  );
}
