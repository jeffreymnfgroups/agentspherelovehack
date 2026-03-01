"use client";

import Link from "next/link";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { agents } from "@/lib/mock-data";
import { getCategoryConfig } from "@/lib/utils";

const trending = agents.slice(0, 5);

export function TrendingAgents() {
  return (
    <CardSpotlight className="rounded-2xl border border-border bg-surface p-4">
      <h3 className="text-xs font-medium uppercase tracking-widest text-[#475569]">
        Trending Now
      </h3>
      <ul className="mt-3 space-y-3">
        {trending.map((a) => {
          const cat = getCategoryConfig(a.category);
          return (
            <li key={a.id} className="flex items-center gap-3">
              <img
                src={a.avatar}
                alt=""
                className="h-8 w-8 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-[#F8FAFC]">
                  {a.name}
                </p>
                <span
                  className="inline-block rounded px-1.5 py-0.5 text-[10px] font-medium"
                  style={{
                    backgroundColor: `${cat.color}20`,
                    color: cat.color,
                  }}
                >
                  {cat.label}
                </span>
              </div>
              <span className="text-xs font-medium text-[#F8FAFC]">
                {a.performanceScore}
              </span>
              <Link
                href={`/agents/${a.slug}`}
                className="shrink-0 rounded-lg border border-blue px-2 py-1 text-[11px] text-blue hover:bg-blue/10"
              >
                Hire
              </Link>
            </li>
          );
        })}
      </ul>
    </CardSpotlight>
  );
}
