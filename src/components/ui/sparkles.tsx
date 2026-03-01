"use client";

import React, { useId, useMemo } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SparklesProps {
  id?: string;
  className?: string;
  background?: string;
  particleSize?: number;
  minSize?: number;
  maxSize?: number;
  speed?: number;
  particleColor?: string;
  particleDensity?: number;
  children?: React.ReactNode;
}

export function Sparkles({
  id,
  className,
  background = "transparent",
  particleSize = 0.4,
  minSize = 0.2,
  maxSize = 0.6,
  speed = 1,
  particleColor = "#94A3B8",
  particleDensity = 50,
  children,
}: SparklesProps) {
  const generatedId = useId();
  const sparkleId = id ?? generatedId;

  const particles = useMemo(() => {
    return Array.from({ length: particleDensity }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: minSize + Math.random() * (maxSize - minSize),
      duration: 2 + Math.random() * 2,
      delay: Math.random() * 2,
    }));
  }, [particleDensity, minSize, maxSize]);

  return (
    <div
      id={sparkleId}
      className={cn("relative overflow-hidden", className)}
      style={{ background }}
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: particleSize * 4,
            height: particleSize * 4,
            backgroundColor: particleColor,
            boxShadow: `0 0 ${particleSize * 6}px ${particleColor}`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: p.duration / speed,
            delay: p.delay,
            repeat: Infinity,
            repeatDelay: 0.5,
          }}
        />
      ))}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
