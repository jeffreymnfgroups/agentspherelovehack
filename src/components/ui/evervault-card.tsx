"use client";

import { useMotionValue } from "motion/react";
import React, { useState } from "react";
import { useMotionTemplate, motion } from "motion/react";
import { cn } from "@/lib/utils";

const characters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export function generateRandomString(length: number): string {
  let result = "";
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export function CardPattern({
  mouseX,
  mouseY,
  randomString,
}: {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  mouseY: ReturnType<typeof useMotionValue<number>>;
  randomString: string;
}) {
  const maskImage = useMotionTemplate`radial-gradient(250px at ${mouseX}px ${mouseY}px, white, transparent)`;
  const style = { maskImage, WebkitMaskImage: maskImage };

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 rounded-xl opacity-40"
      style={style}
    >
      <div className="absolute inset-0 rounded-xl bg-[linear-gradient(to_right,#1E2D4A_1px,transparent_1px),linear-gradient(to_bottom,#1E2D4A_1px,transparent_1px)] bg-[size:4px_4px]" />
      <motion.div
        className="absolute inset-0 rounded-xl"
        style={{ opacity: 0.5 }}
      >
        <pre className="absolute left-0 top-0 whitespace-pre-wrap break-words text-[10px] font-mono text-[#94A3B8]">
          {randomString}
        </pre>
      </motion.div>
    </motion.div>
  );
}

export function EvervaultCard({
  text,
  className,
  children,
}: {
  text?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [randomString, setRandomString] = useState(() =>
    generateRandomString(1500)
  );

  function onMouseMove({
    currentTarget,
    clientX,
    clientY,
  }: React.MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
    setRandomString(generateRandomString(1500));
  }

  return (
    <motion.div
      onMouseMove={onMouseMove}
      className={cn(
        "group/card relative flex w-full rounded-xl border border-[#1E2D4A] bg-[#0F1629]",
        className
      )}
    >
      <CardPattern mouseX={mouseX} mouseY={mouseY} randomString={randomString} />
      {text != null && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl bg-[#0F1629]/80 font-mono text-sm text-[#94A3B8]">
          {text}
        </span>
      )}
      {children != null && (
        <div className="relative z-10 w-full">{children}</div>
      )}
    </motion.div>
  );
}
