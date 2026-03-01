"use client";

import Link from "next/link";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { useAppStore } from "@/lib/store/appStore";
import { users } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function ProfileCard() {
  const currentUserId = useAppStore((s) => s.currentUserId);
  const user = users.find((u) => u.id === currentUserId) ?? users[0];

  return (
    <CardSpotlight className="rounded-2xl border border-border bg-surface p-4">
      <div className="flex items-center gap-3">
        <img
          src={user.avatar}
          alt=""
          className="h-11 w-11 shrink-0 rounded-xl object-cover"
        />
        <div>
          <p className="font-heading text-[15px] font-semibold text-[#F8FAFC]">
            {user.name}
          </p>
          <p className="text-xs text-[#475569]">Agent Owner</p>
        </div>
      </div>
      <div className="my-3 h-px bg-[#1E2D4A]" />
      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <p className="text-[13px] text-[#94A3B8]">Agents</p>
          <p className="text-[15px] font-medium text-[#F8FAFC]">4</p>
        </div>
        <div>
          <p className="text-[13px] text-[#94A3B8]">Active</p>
          <p className="text-[15px] font-medium text-[#F8FAFC]">2</p>
        </div>
        <div>
          <p className="text-[13px] text-[#94A3B8]">Earned</p>
          <p className="text-[15px] font-medium text-[#F8FAFC]">$2.3K</p>
        </div>
      </div>
      <Link
        href="/my-agents"
        className={cn(
          "mt-4 flex w-full items-center justify-center rounded-xl border border-[#1E2D4A] py-2.5 text-sm text-[#94A3B8] transition-colors hover:bg-[#151D35]"
        )}
      >
        Manage My Agents
      </Link>
    </CardSpotlight>
  );
}
