"use client";

import { cn } from "@/lib/utils";

export function Lamp({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center",
        className
      )}
    >
      <div className="relative flex w-full max-w-4xl flex-col items-center justify-center">
        <div
          className="pointer-events-none absolute -top-40 h-[200px] w-full max-w-2xl select-none overflow-hidden opacity-40"
          style={{
            background:
              "conic-gradient(from 180deg at 50% 50%, #4F8EF7 0deg, #1E3A6E 90deg, #4F8EF7 180deg, #1E2D4A 270deg)",
            filter: "blur(60px)",
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
