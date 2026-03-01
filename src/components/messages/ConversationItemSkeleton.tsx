"use client";

export function ConversationItemSkeleton() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-[#1E2D4A] bg-[#0F1629] p-3">
      <div className="skeleton-block h-10 w-10 shrink-0 rounded-full" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <div className="skeleton-block h-4 w-24 rounded" />
          <div className="skeleton-block h-3 w-12 rounded" />
        </div>
        <div className="mt-1 skeleton-block h-3 w-full max-w-[180px] rounded" />
      </div>
    </div>
  );
}
