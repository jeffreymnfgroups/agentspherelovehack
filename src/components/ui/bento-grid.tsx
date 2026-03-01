"use client";

import { cn } from "@/lib/utils";

interface BentoGridProps {
  children: React.ReactNode;
  className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BentoCardProps {
  className?: string;
  children: React.ReactNode;
  span?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
}

export function BentoCard({ className, children, span = 1, rowSpan = 1 }: BentoCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-6",
        span === 2 && "md:col-span-2",
        span === 3 && "md:col-span-3",
        rowSpan === 2 && "md:row-span-2",
        className
      )}
    >
      {children}
    </div>
  );
}
