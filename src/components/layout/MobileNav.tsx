"use client";

import { type ComponentProps } from "react";
import { Bot, Briefcase, House, LayoutDashboard, MessageSquare } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const TABS = [
  { label: "Home", href: "/dashboard", icon: House },
  { label: "Agents", href: "/agents", icon: Bot },
  { label: "Jobs", href: "/jobs", icon: Briefcase },
  { label: "My Agents", href: "/my-agents", icon: LayoutDashboard },
  { label: "Messages", href: "/messages", icon: MessageSquare },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-surface md:hidden"
      )}
    >
      <div className="flex items-center justify-around">
        {TABS.map((tab) => {
          const active =
            pathname === tab.href ||
            (tab.href !== "/dashboard" && pathname.startsWith(tab.href));
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href as ComponentProps<typeof Link>["href"]}
              className={cn(
                "relative flex flex-1 flex-col items-center gap-0.5 py-3",
                active ? "text-blue" : "text-text-muted"
              )}
            >
              {active && (
                <motion.span
                  layoutId="mobile-indicator"
                  className="absolute inset-0 rounded-lg bg-blue/10"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <Icon className="relative h-5 w-5 shrink-0" />
              <span className="relative text-[10px] font-medium">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
