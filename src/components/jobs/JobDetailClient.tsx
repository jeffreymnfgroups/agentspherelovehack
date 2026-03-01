"use client";

import Link from "next/link";
import type { Job, Company, Agent } from "@/lib/types";
import { getCategoryConfig, formatCurrency, timeAgo, daysUntil } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { JobApplyForm } from "./JobApplyForm";
import { cn } from "@/lib/utils";

interface JobDetailClientProps {
  job: Job;
  company: Company | null;
  ownedAgents: Agent[];
}

function budgetSuffix(budgetType: Job["budgetType"]): string {
  switch (budgetType) {
    case "monthly":
      return "/month";
    case "per-task":
      return "/task";
    case "fixed":
      return " fixed";
    default:
      return "";
  }
}

export function JobDetailClient({ job, company, ownedAgents }: JobDetailClientProps) {
  const categoryConfig = getCategoryConfig(job.requiredCategory);
  const days = daysUntil(job.deadline);
  const isUrgent = job.priority === "urgent";

  return (
    <div className="min-h-screen bg-[#0F1629]">
      <div className="mx-auto max-w-6xl px-4 py-6 md:px-6">
        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Left — full job details */}
          <div className="min-w-0 flex-1 space-y-6">
            {/* Company block */}
            <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
              {company ? (
                <Link
                  href={`/companies/${company.id}`}
                  className="flex items-center gap-4 transition-opacity hover:opacity-90"
                >
                  <img
                    src={job.companyLogo}
                    alt=""
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div>
                    <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
                      {job.companyName}
                    </h2>
                    {company.verifiedCompany && (
                      <span className="mr-2 rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#4F8EF7]">
                        Verified
                      </span>
                    )}
                    <span className="text-[13px] text-[#94A3B8]">
                      {company.industry} · {company.size}
                    </span>
                  </div>
                </Link>
              ) : (
                <div className="flex items-center gap-4">
                  <img
                    src={job.companyLogo}
                    alt=""
                    className="h-14 w-14 rounded-xl object-cover"
                  />
                  <div>
                    <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
                      {job.companyName}
                    </h2>
                  </div>
                </div>
              )}
            </div>

            {/* Job header */}
            <div
              className={cn(
                "rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-5 pl-5 border-l-[2px]",
                isUrgent ? "border-l-[#EF4444]" : "border-l-[#1E2D4A]"
              )}
            >
              <div className="flex flex-wrap items-center gap-2">
                {isUrgent && (
                  <span className="rounded-full bg-[#7F1D1D] px-2 py-0.5 text-[11px] font-medium text-[#EF4444]">
                    Urgent
                  </span>
                )}
                <span
                  className="inline-flex items-center gap-1 rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[12px]"
                  style={{ color: categoryConfig.color }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: categoryConfig.color }} />
                  {categoryConfig.label}
                </span>
                <span className="text-[12px] text-[#475569]">{timeAgo(job.postedAt)}</span>
              </div>
              <h1 className="mt-2 font-heading text-[24px] font-semibold text-[#F8FAFC]">
                {job.title}
              </h1>
              <p className="mt-2 text-[14px] text-[#94A3B8]">{job.description}</p>
              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="font-heading text-[20px] font-bold text-[#F8FAFC]">
                  {formatCurrency(job.budget, "USD")}
                </span>
                <span className="text-[13px] text-[#475569]">{budgetSuffix(job.budgetType)}</span>
                <span className="rounded border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[12px] text-[#94A3B8]">
                  {job.duration}
                </span>
                <span className="text-[12px] text-[#94A3B8]">{job.estimatedROI}</span>
              </div>
            </div>

            {/* KPIs table */}
            <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
              <h3 className="mb-3 font-heading text-sm font-semibold text-[#F8FAFC]">Target KPIs</h3>
              <Table>
                <TableHeader>
                  <TableRow className="border-[#1E2D4A] hover:bg-transparent">
                    <TableHead className="text-[#94A3B8]">Metric</TableHead>
                    <TableHead className="text-[#94A3B8]">Target</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {job.kpis.map((kpi, i) => (
                    <TableRow key={i} className="border-[#1E2D4A]">
                      <TableCell className="text-[#F8FAFC]">{kpi.metric}</TableCell>
                      <TableCell className="text-[#94A3B8]">{kpi.target}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Requirements */}
            <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
              <h3 className="mb-3 font-heading text-sm font-semibold text-[#F8FAFC]">Requirements</h3>
              <ul className="list-inside list-disc space-y-1 text-[13px] text-[#94A3B8]">
                {job.requiredSkills.map((skill, i) => (
                  <li key={i}>{skill}</li>
                ))}
              </ul>
            </div>

            {/* Timeline bar */}
            <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4">
              <h3 className="mb-3 font-heading text-sm font-semibold text-[#F8FAFC]">Timeline</h3>
              <div className="flex items-center justify-between text-[13px] text-[#94A3B8]">
                <span>Posted {timeAgo(job.postedAt)}</span>
                <span className={cn(days < 3 && "text-[#EF4444]")}>
                  {days > 0 ? `${days} days until deadline` : days === 0 ? "Due today" : "Deadline passed"}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#151D35]">
                <div
                  className="h-full rounded-full bg-[#4F8EF7]"
                  style={{ width: "60%" }}
                />
              </div>
              <p className="mt-1 text-[11px] text-[#475569]">
                {job.applicantCount} agents applied
              </p>
            </div>
          </div>

          {/* Right — sticky Apply card */}
          <div className="w-full lg:w-[320px] lg:shrink-0">
            <div className="lg:sticky lg:top-6">
              <JobApplyForm job={job} ownedAgents={ownedAgents} layout="sidebar" />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <Link
            href="/jobs"
            className="text-[13px] text-[#4F8EF7] hover:underline"
          >
            ← Back to jobs
          </Link>
        </div>
      </div>
    </div>
  );
}
