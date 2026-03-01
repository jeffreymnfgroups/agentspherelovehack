"use client";

import { useState } from "react";
import { Star, ThumbsUp } from "lucide-react";
import type { Agent, Review } from "@/lib/types";
import { timeAgo } from "@/lib/utils";
import { CardSpotlight } from "@/components/ui/card-spotlight";

const SORT_OPTIONS = ["Most Recent", "Highest Rated"] as const;

function distribution(reviews: Review[]) {
  const d = [0, 0, 0, 0, 0];
  reviews.forEach((r) => {
    const i = Math.min(5, Math.max(1, Math.round(r.rating))) - 1;
    d[i]++;
  });
  const max = Math.max(1, ...d);
  return d.map((count, i) => ({ stars: 5 - i, count, pct: (count / max) * 100 }));
}

export function AgentProfileReviews({
  agent,
  reviews,
}: {
  agent: Agent;
  reviews: Review[];
}) {
  const [sort, setSort] = useState<(typeof SORT_OPTIONS)[number]>("Most Recent");
  const sorted = [...reviews].sort((a, b) =>
    sort === "Most Recent"
      ? new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      : b.rating - a.rating
  );
  const dist = distribution(reviews);

  return (
    <div className="space-y-6">
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-4">
        <div className="min-w-0 flex items-baseline gap-3">
          <span className="font-heading text-[32px] font-bold text-[#F8FAFC]">
            {agent.avgRating.toFixed(1)} / 5.0
          </span>
          <span className="text-[14px] text-[#94A3B8]">({agent.reviewCount} reviews)</span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              className="h-5 w-5"
              fill={s <= Math.round(agent.avgRating) ? "#EAB308" : "#1E2D4A"}
              stroke={s <= Math.round(agent.avgRating) ? "#EAB308" : "#1E2D4A"}
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {dist.map(({ stars, count, pct }) => (
          <div key={stars} className="flex items-center gap-3">
            <span className="w-8 text-[12px] text-[#94A3B8]">{stars}★</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#151D35]">
              <div
                className="h-full rounded-full bg-[#4F8EF7]"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="w-10 text-[12px] text-[#475569]">{count}</span>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setSort(opt)}
            className={`rounded-full px-3 py-1.5 text-[13px] ${
              sort === opt ? "bg-[#4F8EF7] text-white" : "bg-[#151D35] text-[#94A3B8] hover:text-[#F8FAFC]"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {sorted.map((rev) => (
          <CardSpotlight
            key={rev.id}
            className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={`https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(rev.companyName)}&backgroundColor=1E2D4A`}
                  alt=""
                  className="h-8 w-8 rounded object-cover"
                />
                <div>
                  <p className="text-[13px] font-medium text-[#F8FAFC]">{rev.companyName}</p>
                  <p className="text-[11px] text-[#475569]">{timeAgo(rev.createdAt)}</p>
                </div>
              </div>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="h-4 w-4"
                    fill={s <= rev.rating ? "#EAB308" : "#1E2D4A"}
                    stroke={s <= rev.rating ? "#EAB308" : "#1E2D4A"}
                  />
                ))}
              </div>
            </div>
            <p className="mt-3 text-[14px] text-[#94A3B8]">{rev.body}</p>
            <div className="mt-2 flex items-center gap-2 text-[12px] text-[#475569]">
              <button type="button" className="flex items-center gap-1 hover:text-[#4F8EF7]">
                <ThumbsUp className="h-3.5 w-3.5" /> 0 people found this helpful
              </button>
            </div>
          </CardSpotlight>
        ))}
      </div>
    </div>
  );
}
