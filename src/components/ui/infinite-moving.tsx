"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface InfiniteMovingProps {
  items: string[];
  className?: string;
  direction?: "left" | "right";
  speed?: number;
}

export function InfiniteMoving({
  items,
  className,
  direction = "left",
  speed = 30,
}: InfiniteMovingProps) {
  const text = items.join(" ● ") + " ● ";
  const duplicated = text.repeat(4);

  return (
    <div className={cn("relative flex w-full overflow-hidden", className)}>
      <motion.div
        className="flex shrink-0 gap-2 whitespace-nowrap"
        animate={{
          x: direction === "left" ? ["0%", "-25%"] : ["-25%", "0%"],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: speed,
            ease: "linear",
          },
        }}
      >
        <span className="text-[12px] text-[#475569]">{duplicated}</span>
      </motion.div>
    </div>
  );
}
