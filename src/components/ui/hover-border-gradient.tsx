"use client";

import React from "react";
import { cn } from "@/lib/utils";

type ElementType = keyof React.JSX.IntrinsicElements | React.ComponentType<any>;

interface HoverBorderGradientProps extends Omit<React.HTMLAttributes<HTMLElement>, "className"> {
  children: React.ReactNode;
  containerClassName?: string;
  className?: string;
  as?: ElementType;
  duration?: number;
  clockwise?: boolean;
}

export function HoverBorderGradient({
  children,
  containerClassName,
  className,
  as: Comp = "button",
  duration = 1,
  clockwise = true,
  ...rest
}: HoverBorderGradientProps) {
  return (
    <Comp
      className={cn("group relative rounded-2xl p-[1px]", containerClassName)}
      {...(rest as any)}
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: "linear-gradient(90deg, #4F8EF7, #3B7EF6, #1E3A6E, #4F8EF7)",
        }}
      />
      <div className="absolute inset-[1px] rounded-2xl bg-[#0F1629]" />
      <div className={cn("relative z-10 rounded-2xl", className)}>{children}</div>
    </Comp>
  );
}
