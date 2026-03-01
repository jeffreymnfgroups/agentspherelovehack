"use client";

import Link from "next/link";
import { MapPin, ExternalLink } from "lucide-react";
import type { Company, Job, Agent, Review } from "@/lib/types";
import { CompanyProfileTabs } from "./CompanyProfileTabs";

interface CompanyProfileClientProps {
  company: Company;
  jobs: Job[];
  agents: Agent[];
  reviews: Review[];
}

export function CompanyProfileClient({
  company,
  jobs,
  agents,
  reviews,
}: CompanyProfileClientProps) {
  const openJobs = jobs.filter((j) => j.status === "open");

  const stats = [
    { label: "Total Agents", value: company.hiredAgentIds.length.toString() },
    { label: "Open Jobs", value: company.openJobCount.toString() },
    {
      label: "Tasks Completed",
      value: company.totalTasksCompleted.toLocaleString(),
    },
    {
      label: "Total Saved (ROI)",
      value: `$${company.totalSaved.toLocaleString()}`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F1629]">
      {/* Header: bg #0F1629, border-bottom #1E2D4A, padding 32px */}
      <header className="border-b border-[#1E2D4A] bg-[#0F1629] px-4 py-8 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex shrink-0 items-start gap-3">
                <img
                  src={company.logo}
                  alt=""
                  className="h-[72px] w-[72px] rounded-2xl border border-[#1E2D4A] bg-[#151D35] object-cover"
                />
                {company.verifiedCompany && (
                  <span className="inline-flex shrink-0 rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-1 text-[11px] text-[#94A3B8]">
                    Verified
                  </span>
                )}
              </div>
              <div>
                <h1 className="font-heading text-[28px] font-semibold text-[#F8FAFC]">
                  {company.name}
                </h1>
                <p className="mt-1 text-[14px] text-[#94A3B8]">
                  {company.industry} · {company.size}
                </p>
                <p className="mt-2 max-w-xl text-[14px] text-[#94A3B8]">
                  {company.description}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-start gap-2 lg:items-end">
              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/jobs?company=${company.id}`}
                  className="rounded-lg bg-[#4F8EF7] px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-[#3B7EF6]"
                >
                  Post a Job
                </Link>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E2D4A] px-4 py-2 text-[14px] text-[#94A3B8] transition-colors hover:border-[#2A3F6B] hover:text-[#F8FAFC]"
                >
                  Website
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
              <span className="flex items-center gap-1.5 text-[13px] text-[#475569]">
                <MapPin className="h-3.5 w-3.5" />
                {company.location}
              </span>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-8 grid grid-cols-2 divide-x divide-[#1E2D4A] border-t border-[#1E2D4A] md:grid-cols-4">
            {stats.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center py-4 text-center"
              >
                <span className="font-heading text-[18px] font-bold text-[#F8FAFC]">
                  {value}
                </span>
                <span className="mt-0.5 text-[11px] text-[#475569]">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6 md:px-8">
        <CompanyProfileTabs
          company={company}
          jobs={jobs}
          openJobs={openJobs}
          agents={agents}
          reviews={reviews}
        />
      </div>
    </div>
  );
}
