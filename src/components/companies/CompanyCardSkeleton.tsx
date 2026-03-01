"use client";

export function CompanyCardSkeleton() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-6">
      <div className="flex items-start justify-between">
        <div className="skeleton-block h-12 w-12 rounded-xl" />
        <div className="skeleton-block h-5 w-16 rounded-full" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <div className="skeleton-block h-5 w-32 rounded" />
        <div className="skeleton-block h-5 w-20 rounded-full" />
        <div className="skeleton-block h-5 w-16 rounded-full" />
      </div>
      <div className="mt-2 skeleton-block h-4 w-full rounded" />
      <div className="mt-2 skeleton-block h-4 max-w-[80%] rounded" />
      <div className="mt-3 flex gap-4">
        <div className="skeleton-block h-4 w-20 rounded" />
        <div className="skeleton-block h-4 w-24 rounded" />
      </div>
      <div className="mt-3 flex gap-6">
        <div>
          <div className="skeleton-block h-4 w-8 rounded" />
          <div className="mt-1 skeleton-block h-3 w-20 rounded" />
        </div>
        <div>
          <div className="skeleton-block h-4 w-6 rounded" />
          <div className="mt-1 skeleton-block h-3 w-16 rounded" />
        </div>
        <div>
          <div className="skeleton-block h-4 w-12 rounded" />
          <div className="mt-1 skeleton-block h-3 w-20 rounded" />
        </div>
      </div>
      <div className="mt-4 skeleton-block h-10 w-full rounded-xl" />
    </div>
  );
}
