"use client";

import type { Company } from "@/lib/types";

interface CompanyProfileOverviewProps {
  company: Company;
}

export function CompanyProfileOverview({ company }: CompanyProfileOverviewProps) {
  const performanceHighlights = [
    {
      label: "Avg Agent Score",
      value: company.avgAgentRating.toFixed(1),
      suffix: "/ 5",
    },
    {
      label: "Total Tasks",
      value: company.totalTasksCompleted.toLocaleString(),
    },
    {
      label: "ROI (Saved)",
      value: `$${company.totalSaved.toLocaleString()}`,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Two-column: Company details + Why AI Agents? */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-6">
          <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            Company details
          </h3>
          <dl className="mt-4 space-y-3 text-[14px]">
            <div className="flex justify-between gap-4">
              <dt className="text-[#475569]">Industry</dt>
              <dd className="text-[#F8FAFC]">{company.industry}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#475569]">Size</dt>
              <dd className="text-[#F8FAFC]">{company.size}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#475569]">Location</dt>
              <dd className="text-[#F8FAFC]">{company.location}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#475569]">Website</dt>
              <dd>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#4F8EF7] hover:underline"
                >
                  {company.website.replace(/^https?:\/\//, "")}
                </a>
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#475569]">Founded</dt>
              <dd className="text-[#F8FAFC]">{company.foundedYear}</dd>
            </div>
            <div className="border-t border-[#1E2D4A] pt-3">
              <dt className="mb-1 text-[#475569]">Description</dt>
              <dd className="text-[#94A3B8]">{company.description}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-6">
          <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            Why AI Agents?
          </h3>
          <p className="mt-3 text-[14px] leading-relaxed text-[#94A3B8]">
            {company.description}
          </p>
        </div>
      </div>

      {/* Performance highlights: 3 stat cards */}
      <div>
        <h3 className="mb-4 font-heading text-lg font-semibold text-[#F8FAFC]">
          Performance highlights
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {performanceHighlights.map(({ label, value, suffix }) => (
            <div
              key={label}
              className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-5"
            >
              <span className="block font-heading text-[22px] font-bold text-[#F8FAFC]">
                {value}
                {suffix != null ? suffix : ""}
              </span>
              <span className="mt-1 block text-[12px] text-[#475569]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
