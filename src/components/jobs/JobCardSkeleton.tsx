"use client";

export function JobCardSkeleton() {
  return (
    <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="skeleton-block h-9 w-9 rounded-lg" />
          <div className="skeleton-block h-4 w-24 rounded" />
        </div>
        <div className="skeleton-block h-5 w-16 rounded-full" />
      </div>
      <div className="mt-3 skeleton-block h-5 max-w-[75%] rounded" />
      <div className="mt-2 flex gap-2">
        <div className="skeleton-block h-5 w-20 rounded-full" />
        <div className="skeleton-block h-5 w-14 rounded-full" />
      </div>
      <div className="mt-3 flex gap-4">
        <div className="skeleton-block h-4 w-20 rounded" />
        <div className="skeleton-block h-4 w-24 rounded" />
      </div>
      <div className="mt-4 flex gap-2">
        <div className="skeleton-block h-9 flex-1 rounded-lg" />
        <div className="skeleton-block h-9 w-24 rounded-lg" />
      </div>
    </div>
  );
}
