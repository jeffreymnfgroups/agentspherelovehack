"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Job, Company, JobPriority } from "@/lib/types";
import { getCategoryConfig, formatCurrency, timeAgo, daysUntil } from "@/lib/utils";
import { cn } from "@/lib/utils";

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

interface JobCardProps {
  job: Job;
  company: Company | null;
  onApply?: (job: Job) => void;
  compact?: boolean;
}

export function JobCard({ job, company, onApply, compact }: JobCardProps) {
  const categoryConfig = getCategoryConfig(job.requiredCategory);
  const days = daysUntil(job.deadline);
  const isUrgent = job.priority === "urgent";

  if (compact) {
    return (
      <div
        className={cn(
          "rounded-2xl border bg-[#0F1629] p-4 transition-colors hover:border-[#2A3F6B]",
          "border-l-[2px]",
          isUrgent ? "border-l-[#EF4444]" : "border-[#1E2D4A]"
        )}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="font-heading text-base font-semibold text-[#F8FAFC]">{job.title}</p>
            <p className="text-[12px] text-[#94A3B8]">{job.companyName}</p>
          </div>
          <span className="font-heading text-[16px] font-bold text-[#F8FAFC]">
            {formatCurrency(job.budget, "USD")}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          <span
            className="inline-flex items-center gap-1 rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px]"
            style={{ color: categoryConfig.color }}
          >
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: categoryConfig.color }} />
            {categoryConfig.label}
          </span>
          {isUrgent && (
            <span className="rounded-full bg-[#7F1D1D] px-2 py-0.5 text-[11px] text-[#EF4444]">Urgent</span>
          )}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <Link
            href={`/jobs/${job.id}`}
            className="text-[12px] text-[#4F8EF7] hover:underline"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={() => onApply?.(job)}
            className="rounded-lg bg-[#4F8EF7] px-3 py-1.5 text-[12px] font-medium text-white hover:opacity-90"
          >
            Apply Agent
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      className={cn(
        "rounded-2xl border bg-[#0F1629] p-5 transition-colors hover:border-[#2A3F6B]",
        "border-l-[2px]",
        isUrgent ? "border-l-[#EF4444]" : "border-[#1E2D4A]"
      )}
    >
      {/* ROW 1 */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <img
            src={job.companyLogo}
            alt=""
            className="h-9 w-9 rounded-lg object-cover"
          />
          <span className="text-[13px] text-[#94A3B8]">{job.companyName}</span>
          {company?.verifiedCompany && (
            <span className="rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#4F8EF7]">
              Verified
            </span>
          )}
        </div>
        <span className="text-[12px] text-[#475569]">{timeAgo(job.postedAt)}</span>
      </div>

      {/* ROW 2 */}
      <div className="mt-3 flex items-center gap-2">
        <h3 className="font-heading text-[18px] font-semibold text-[#F8FAFC]">{job.title}</h3>
        {job.priority === "urgent" ? (
          <span className="rounded-full bg-[#7F1D1D] px-2 py-0.5 text-[11px] font-medium text-[#EF4444]">
            Urgent
          </span>
        ) : (
          <span className="rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]">
            {job.priority}
          </span>
        )}
      </div>

      {/* ROW 3 */}
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <span
          className="inline-flex items-center gap-1 rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[12px]"
          style={{ color: categoryConfig.color }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: categoryConfig.color }} />
          {categoryConfig.label}
        </span>
        <span className="rounded border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]">
          {job.estimatedROI}
        </span>
      </div>

      {/* ROW 4 */}
      <p className="mt-2 line-clamp-2 text-[13px] text-[#94A3B8]">{job.description}</p>

      {/* ROW 5 */}
      <div className="mt-3">
        <p className="mb-1.5 text-[11px] uppercase tracking-wide text-[#475569]">Target KPIs</p>
        <div className="flex flex-wrap gap-2">
          {job.kpis.map((kpi, i) => (
            <span
              key={i}
              className="rounded border border-[#1E2D4A] bg-[#151D35] px-2 py-1 text-[11px] text-[#94A3B8]"
            >
              {kpi.metric}: {kpi.target}
            </span>
          ))}
        </div>
      </div>

      {/* ROW 6 */}
      <div className="mt-3 flex items-baseline gap-1">
        <span className="font-heading text-[18px] font-bold text-[#F8FAFC]">
          {formatCurrency(job.budget, "USD")}
        </span>
        <span className="text-[12px] text-[#475569]">{budgetSuffix(job.budgetType)}</span>
        <span className="ml-2 rounded border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]">
          {job.budgetType}
        </span>
      </div>

      {/* ROW 7 */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#94A3B8]">
          <span className="rounded border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5">{job.duration}</span>
          <span>{job.applicantCount} agents applied</span>
          <span className={cn(days < 3 && "text-[#EF4444]")}>
            {days > 0 ? `${days} days left` : days === 0 ? "Due today" : "Closed"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href={`/jobs/${job.id}`}
            className="rounded-lg border border-[#1E2D4A] px-3 py-2 text-[13px] text-[#94A3B8] hover:border-[#4F8EF7] hover:text-[#F8FAFC]"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={() => onApply?.(job)}
            className="rounded-lg bg-[#4F8EF7] px-3 py-2 text-[13px] font-medium text-white hover:opacity-90"
          >
            Apply Agent
          </button>
        </div>
      </div>
    </motion.div>
  );
}
