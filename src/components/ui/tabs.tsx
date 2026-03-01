"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Tab = {
  title: string;
  value: string;
  content?: string | React.ReactNode | any;
};

export const Tabs = ({
  tabs: propTabs,
  containerClassName,
  activeTabClassName,
  tabClassName,
  contentClassName,
}: {
  tabs: Tab[];
  containerClassName?: string;
  activeTabClassName?: string;
  tabClassName?: string;
  contentClassName?: string;
}) => {
  const [activeValue, setActiveValue] = useState(propTabs[0]?.value ?? "");
  const active = propTabs.find((t) => t.value === activeValue) ?? propTabs[0];

  return (
    <>
      <div
        className={cn(
          "flex flex-row items-center justify-start gap-1 relative overflow-auto sm:overflow-visible no-visible-scrollbar max-w-full w-full border-b border-[#1E2D4A]",
          containerClassName
        )}
      >
        {propTabs.map((tab) => {
          const isActive = activeValue === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveValue(tab.value)}
              className={cn(
                "relative px-4 py-2.5 rounded-full text-[13px] font-medium transition-colors",
                isActive ? "text-white" : "text-[#94A3B8] hover:text-[#F8FAFC]",
                tabClassName
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="profileTab"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className={cn("absolute inset-0 rounded-full", activeTabClassName || "bg-[#4F8EF7]")}
                />
              )}
              <span className="relative block z-[1]">{tab.title}</span>
            </button>
          );
        })}
      </div>
      <div className={cn("w-full", contentClassName)}>
        {active?.content}
      </div>
    </>
  );
};

export const FadeInDiv = ({
  className,
  tabs,
  active,
}: {
  className?: string;
  key?: string;
  tabs: Tab[];
  active: Tab;
  hovering?: boolean;
}) => {
  return (
    <div className={cn("relative w-full min-h-[200px]", className)}>
      {active?.content}
    </div>
  );
};
