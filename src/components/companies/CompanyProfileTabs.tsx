"use client";

import { Tabs } from "@/components/ui/tabs";
import type { Company, Job, Agent, Review } from "@/lib/types";
import { CompanyProfileOverview } from "./CompanyProfileOverview";
import { CompanyProfileAgents } from "./CompanyProfileAgents";
import { CompanyProfileJobs } from "./CompanyProfileJobs";
import { CompanyProfileReviews } from "./CompanyProfileReviews";

interface CompanyProfileTabsProps {
  company: Company;
  jobs: Job[];
  openJobs: Job[];
  agents: Agent[];
  reviews: Review[];
}

export function CompanyProfileTabs({
  company,
  jobs,
  openJobs,
  agents,
  reviews,
}: CompanyProfileTabsProps) {
  const tabs = [
    {
      title: "Overview",
      value: "overview",
      content: <CompanyProfileOverview company={company} />,
    },
    {
      title: "Active Agents",
      value: "agents",
      content: (
        <CompanyProfileAgents company={company} agents={agents} />
      ),
    },
    {
      title: "Open Jobs",
      value: "jobs",
      content: (
        <CompanyProfileJobs
          company={company}
          jobs={jobs}
          openJobs={openJobs}
        />
      ),
    },
    {
      title: "Reviews",
      value: "reviews",
      content: (
        <CompanyProfileReviews company={company} reviews={reviews} />
      ),
    },
  ];

  return (
    <Tabs
      tabs={tabs}
      containerClassName="border-b border-[#1E2D4A] bg-[#0F1629]"
      activeTabClassName="!bg-[#4F8EF7] rounded-full"
      tabClassName="px-4 py-2 rounded-full text-[13px] text-[#475569] data-[active]:text-[#F8FAFC]"
      contentClassName="mt-4 min-h-[400px]"
    />
  );
}
