"use client";

import Link from "next/link";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { jobs } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

const hotJobs = jobs.filter((j) => j.priority === "urgent").slice(0, 4);
const fallback = jobs.slice(0, 4);

const list = hotJobs.length >= 4 ? hotJobs : fallback;

export function HotJobs() {
  return (
    <CardSpotlight className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-center gap-2">
        <h3 className="text-xs font-medium uppercase tracking-widest text-[#475569]">
          Urgent Jobs
        </h3>
        <span className="h-1.5 w-1.5 rounded-full bg-danger" />
      </div>
      <ul className="mt-3 space-y-3">
        {list.map((j) => (
          <li key={j.id} className="flex items-center gap-3">
            <img
              src={j.companyLogo}
              alt=""
              className="h-8 w-8 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] text-[#F8FAFC]">{j.title}</p>
              <p className="text-[13px] font-bold text-blue">
                {formatCurrency(j.budget, "USD")}
                {j.budgetType === "monthly" ? "/mo" : ""}
              </p>
            </div>
            <Link
              href={`/jobs/${j.id}`}
              className="shrink-0 text-[12px] text-blue hover:underline"
            >
              Apply
            </Link>
          </li>
        ))}
      </ul>
    </CardSpotlight>
  );
}
