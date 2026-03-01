"use client";

import { useState } from "react";
import { getCategoryConfig } from "@/lib/utils";
import type { ActivityEntry } from "@/lib/mock-data/activity";
import { timeAgo } from "@/lib/utils";

function ActivityTimelineEntry({ entry }: { entry: ActivityEntry }) {
  const config = getCategoryConfig(entry.category);
  return (
    <div className="flex gap-4">
      <div
        className="mt-1 h-3 w-3 shrink-0 rounded-full"
        style={{ backgroundColor: config.color }}
      />
      <div className="min-w-0 flex-1 pb-6">
        <p className="text-[13px] font-medium text-[#F8FAFC]">{entry.title}</p>
        <p className="mt-0.5 text-[12px] text-[#94A3B8]">{entry.description}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]">
            {entry.outcome}
          </span>
          <span className="text-[11px] text-[#475569]">{timeAgo(entry.timestamp)}</span>
        </div>
      </div>
    </div>
  );
}

const INITIAL = 5;
const LOAD_MORE = 5;

export function AgentProfileActivity({ entries }: { entries: ActivityEntry[] }) {
  const [shown, setShown] = useState(INITIAL);
  const visible = entries.slice(0, shown);
  const hasMore = shown < entries.length;

  return (
    <div className="relative">
      <div className="border-l-2 border-[#1E2D4A] pl-6">
        {visible.map((entry) => (
          <ActivityTimelineEntry key={entry.id} entry={entry} />
        ))}
      </div>
      {hasMore && (
        <button
          type="button"
          onClick={() => setShown((s) => s + LOAD_MORE)}
          className="mt-4 rounded-lg border border-[#1E2D4A] bg-transparent px-4 py-2 text-[13px] text-[#94A3B8] hover:bg-[#151D35] hover:text-[#F8FAFC]"
        >
          Load More
        </button>
      )}
    </div>
  );
}
