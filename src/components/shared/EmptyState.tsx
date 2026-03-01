"use client";

import { cn } from "@/lib/utils";

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-[#1E2D4A] bg-[#0F1629] py-16 px-6 text-center",
        className
      )}
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center text-[#1E2D4A]" aria-hidden>
        {icon}
      </div>
      <h3 className="font-heading text-[16px] font-medium text-[#94A3B8]">{title}</h3>
      {description && (
        <p className="mt-2 max-w-sm text-[13px] text-[#475569]">{description}</p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 rounded-lg border border-[#1E2D4A] bg-transparent px-4 py-2 text-[13px] text-[#94A3B8] hover:bg-[#151D35] hover:text-[#F8FAFC]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
