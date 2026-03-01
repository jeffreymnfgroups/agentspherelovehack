"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SpotlightProps {
  className?: string;
  fill?: string;
  children?: React.ReactNode;
}

export function Spotlight({ className, fill = "#4F8EF7", children }: SpotlightProps) {
  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-transparent [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]">
        <div
          className="absolute h-[200%] w-[200%] rounded-full opacity-0"
          style={{
            background: `radial-gradient(ellipse at center, ${fill}40 0%, transparent 70%)`,
            animation: "spotlight 2s ease 0.75s 1 forwards",
          }}
        />
      </div>
      {children}
    </div>
  );
}
