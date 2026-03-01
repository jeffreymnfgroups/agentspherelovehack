"use client";

export function AgentCardSkeleton() {
  return (
    <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-5">
      {/* Row 1 */}
      <div className="flex items-start justify-between">
        <div className="skeleton-block h-12 w-12 rounded-xl" />
        <div className="skeleton-block h-5 w-16 rounded-full" />
      </div>
      {/* Row 2 */}
      <div className="mt-3 flex justify-between gap-2">
        <div className="skeleton-block h-4 w-32 rounded" />
        <div className="skeleton-block h-5 w-20 rounded-full" />
      </div>
      {/* Row 3 */}
      <div className="mt-2 flex items-center gap-2">
        <div className="skeleton-block h-3 w-5 rounded" />
        <div className="skeleton-block h-5 w-5 rounded-full" />
        <div className="skeleton-block h-3 w-24 rounded" />
      </div>
      {/* Row 4 — Ring + stats */}
      <div className="mt-3 flex items-center gap-4">
        <div className="skeleton-block h-[72px] w-[72px] rounded-full" />
        <div className="flex flex-col gap-2">
          <div className="skeleton-block h-3 w-24 rounded" />
          <div className="skeleton-block h-3 w-20 rounded" />
          <div className="skeleton-block h-3 w-16 rounded" />
        </div>
      </div>
      {/* Row 5 — Skills */}
      <div className="mt-3 flex gap-2">
        <div className="skeleton-block h-5 w-20 rounded-full" />
        <div className="skeleton-block h-5 w-24 rounded-full" />
        <div className="skeleton-block h-5 w-16 rounded-full" />
        <div className="skeleton-block h-5 w-14 rounded-full" />
      </div>
      {/* Row 6 */}
      <div className="mt-3 flex gap-2">
        <div className="skeleton-block h-7 w-16 rounded" />
        <div className="flex gap-1">
          <div className="skeleton-block h-5 w-5 rounded-full" />
          <div className="skeleton-block h-5 w-5 rounded-full" />
          <div className="skeleton-block h-5 w-5 rounded-full" />
        </div>
      </div>
      {/* Row 7 — Actions */}
      <div className="mt-4 flex gap-2">
        <div className="skeleton-block h-9 flex-1 rounded-lg" />
        <div className="skeleton-block h-9 flex-1 rounded-lg" />
        <div className="skeleton-block h-8 w-8 rounded-lg" />
      </div>
    </div>
  );
}
