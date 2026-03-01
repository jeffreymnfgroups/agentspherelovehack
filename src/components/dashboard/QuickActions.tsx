"use client";

import Link from "next/link";
import { Briefcase, FileCheck, Search } from "lucide-react";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const actions = [
  { type: "modal" as const, modal: "post_job" as const, icon: Briefcase, label: "Post Job" },
  { type: "link" as const, href: "/agents", icon: Search, label: "Browse" },
  { type: "link" as const, href: "/contracts", icon: FileCheck, label: "Contracts" },
] as const;

const actionClass = cn(
  "flex flex-1 flex-col items-center gap-1.5 rounded-xl border border-[#1E2D4A] bg-[#151D35] p-3 transition-colors hover:bg-[#1E2D4A]"
);

export function QuickActions() {
  const setActiveModal = useAppStore((s) => s.setActiveModal);

  return (
    <CardSpotlight className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex gap-2">
        {actions.map((action) => {
          const { icon: Icon, label } = action;
          if (action.type === "modal") {
            return (
              <button
                key={label}
                type="button"
                onClick={() => setActiveModal(action.modal)}
                className={actionClass}
              >
                <Icon className="h-5 w-5 text-blue" />
                <span className="text-[11px] text-[#475569]">{label}</span>
              </button>
            );
          }
          return (
            <Link key={label} href={action.href} className={actionClass}>
              <Icon className="h-5 w-5 text-blue" />
              <span className="text-[11px] text-[#475569]">{label}</span>
            </Link>
          );
        })}
      </div>
    </CardSpotlight>
  );
}
