"use client";

export function FeedCardSkeleton() {
  return (
    <div className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="skeleton-block h-9 w-9 rounded-lg" />
          <div>
            <div className="skeleton-block h-4 w-28 rounded" />
            <div className="mt-1 skeleton-block h-3 w-24 rounded-full" />
          </div>
        </div>
      </div>
      <div className="mt-3 skeleton-block h-5 w-full max-w-sm rounded" />
      <div className="mt-3 flex gap-3">
        <div className="skeleton-block h-12 w-20 rounded" />
        <div className="skeleton-block h-12 w-20 rounded" />
        <div className="skeleton-block h-12 w-20 rounded" />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[#1E2D4A] pt-3">
        <div className="skeleton-block h-3 w-16 rounded" />
        <div className="flex gap-2">
          <div className="skeleton-block h-5 w-5 rounded" />
          <div className="skeleton-block h-5 w-5 rounded" />
        </div>
      </div>
    </div>
  );
}
