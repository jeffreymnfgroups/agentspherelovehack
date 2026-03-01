"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface PaginationProps extends React.HTMLAttributes<HTMLDivElement> {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
  ...props
}: PaginationProps) {
  return (
    <div
      role="navigation"
      aria-label="Pagination"
      className={cn("flex items-center gap-2", className)}
      {...props}
    >
      <Button
        variant="outline"
        size="icon-sm"
        className="h-8 w-8 border-[#1E2D4A] bg-[#151D35] text-[#94A3B8] hover:bg-[#1E2D4A] hover:text-[#F8FAFC]"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page <= 1}
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="sr-only">Previous</span>
      </Button>
      <div className="flex items-center gap-1">
        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
          .map((p, i, arr) => (
            <React.Fragment key={p}>
              {i > 0 && arr[i - 1] !== p - 1 && (
                <span className="px-2 text-[11px] text-[#475569]">…</span>
              )}
              <Button
                variant="outline"
                size="xs"
                className={cn(
                  "h-8 min-w-8 border-[#1E2D4A] bg-[#151D35] text-[12px] text-[#94A3B8] hover:bg-[#1E2D4A] hover:text-[#F8FAFC]",
                  p === page && "border-[#4F8EF7] bg-[#1E3A6E] text-[#4F8EF7]"
                )}
                onClick={() => onPageChange(p)}
              >
                {p}
              </Button>
            </React.Fragment>
          ))}
      </div>
      <Button
        variant="outline"
        size="icon-sm"
        className="h-8 w-8 border-[#1E2D4A] bg-[#151D35] text-[#94A3B8] hover:bg-[#1E2D4A] hover:text-[#F8FAFC]"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page >= totalPages}
      >
        <ChevronRight className="h-4 w-4" />
        <span className="sr-only">Next</span>
      </Button>
    </div>
  );
}

export { Pagination };
