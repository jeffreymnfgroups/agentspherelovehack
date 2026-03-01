"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface InfiniteMovingCardsProps {
  items: React.ReactNode[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}

const speedMap = { fast: 40, normal: 60, slow: 80 };

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "slow",
  pauseOnHover = true,
  className,
}: InfiniteMovingCardsProps) {
  const duration = speedMap[speed];
  const duplicated = [...items, ...items];

  return (
    <div className={cn("relative flex w-full overflow-hidden", className)}>
      <motion.div
        className="flex gap-4"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration,
            ease: "linear",
          },
        }}
        style={{ width: "max-content" }}
      >
        {duplicated.map((item, i) => (
          <div
            key={i}
            className="shrink-0"
            style={{ width: "max-content" }}
            onMouseEnter={pauseOnHover ? () => {} : undefined}
            onMouseLeave={pauseOnHover ? () => {} : undefined}
          >
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
