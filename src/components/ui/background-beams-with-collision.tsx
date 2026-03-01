"use client";

import React, { useRef, useState, useCallback } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function BackgroundBeamsWithCollision({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState({ x: 0.5, y: 0.5 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!parentRef.current) return;
      const rect = parentRef.current.getBoundingClientRect();
      setMouse({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    },
    []
  );

  return (
    <div
      ref={parentRef}
      onMouseMove={handleMouseMove}
      className={cn("relative min-h-screen w-full overflow-hidden", className)}
    >
      <div className="absolute inset-0 bg-[#0A0E1A]" />
      <CollisionMechanism
        containerRef={containerRef}
        parentRef={parentRef}
        mouse={mouse}
      />
      <div ref={containerRef} className="relative z-10">
        {children}
      </div>
    </div>
  );
}

function CollisionMechanism({
  containerRef,
  parentRef,
  mouse,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  parentRef: React.RefObject<HTMLDivElement | null>;
  mouse: { x: number; y: number };
}) {
  const beams = [{ rotate: 0 }, { rotate: 45 }, { rotate: -45 }, { rotate: 90 }, { rotate: -90 }];

  return (
    <div className="pointer-events-none absolute inset-0">
      {beams.map((beam, i) => (
        <motion.div
          key={i}
          className="absolute h-[1px] w-[100vw] origin-bottom"
          style={{
            left: `${mouse.x * 100}vw`,
            top: `${mouse.y * 100}vh`,
            background:
              "linear-gradient(90deg, transparent, rgba(79,142,247,0.4), rgba(79,142,247,0.2), transparent)",
            rotate: beam.rotate,
            transformOrigin: "center center",
          }}
          initial={{ opacity: 0, scaleY: 0 }}
          animate={{
            opacity: [0, 0.6, 0.4, 0],
            scaleY: [0, 1, 1, 0],
            y: [0, 0, 800, 1200],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: i * 0.8,
            repeatDelay: 1,
          }}
        />
      ))}
    </div>
  );
}
