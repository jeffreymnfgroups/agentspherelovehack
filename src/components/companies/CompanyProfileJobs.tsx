"use client";

import Link from "next/link";
import type { Company, Job } from "@/lib/types";
import { JobCard } from "@/components/jobs/JobCard";

interface CompanyProfileJobsProps {
  company: Company;
  jobs: Job[];
  openJobs: Job[];
}

export function CompanyProfileJobs({
  company,
  openJobs,
}: CompanyProfileJobsProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
          Open Jobs
        </h3>
        <Link
          href={`/jobs?company=${company.id}`}
          className="rounded-lg bg-[#4F8EF7] px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-[#3B7EF6]"
        >
          Post New Job
        </Link>
      </div>

      {openJobs.length === 0 ? (
        <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-8 text-center">
          <p className="text-[14px] text-[#94A3B8]">No open jobs at the moment.</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {openJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              company={company}
              compact
            />
          ))}
        </div>
      )}
    </div>
  );
}
