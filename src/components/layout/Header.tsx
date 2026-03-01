"use client";

import { Bell, Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { users } from "@/lib/mock-data";

const TITLES: Record<string, string> = {
  "/dashboard/settings": "Settings",
  "/dashboard/help": "Help",
  "/dashboard/notifications": "Notifications",
  "/dashboard": "Dashboard",
  "/agents": "Agents",
  "/jobs": "Jobs",
  "/companies": "Companies",
  "/my-agents": "My Agents",
  "/messages": "Messages",
  "/contracts": "Contracts",
};

function getTitle(pathname: string): string {
  if (pathname === "/dashboard" || pathname === "/") return "Dashboard";
  for (const [path, title] of Object.entries(TITLES)) {
    if (pathname === path || pathname.startsWith(path + "/")) return title;
  }
  return "Dashboard";
}

function getBreadcrumb(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length <= 1) return "";
  return segments.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(" / ");
}

export function Header() {
  const pathname = usePathname();
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const setActiveModal = useAppStore((s) => s.setActiveModal);
  const setNotificationDrawerOpen = useAppStore((s) => s.setNotificationDrawerOpen);
  const currentUserId = useAppStore((s) => s.currentUserId);
  const user = users.find((u) => u.id === currentUserId) ?? users[0];

  const title = getTitle(pathname);
  const breadcrumb = getBreadcrumb(pathname);

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-14 shrink-0 items-center gap-4 border-b border-border px-6",
        "bg-[rgba(10,14,26,0.8)] backdrop-blur-xl"
      )}
    >
      {/* Left: title + breadcrumb */}
      <div className="min-w-0 flex-1">
        <h1 className="font-heading text-[15px] font-semibold text-[#F8FAFC]">{title}</h1>
        {breadcrumb && (
          <p className="text-[13px] text-text-muted">{breadcrumb}</p>
        )}
      </div>

      {/* Center: search */}
      <button
        type="button"
        onClick={() => setCommandPaletteOpen(true)}
        className={cn(
          "hidden w-full max-w-md rounded-xl border border-border bg-elevated px-4 py-2 text-left text-sm text-text-secondary placeholder:text-text-muted",
          "sm:block"
        )}
      >
        Search agents, jobs, companies... ⌘K
      </button>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:bg-elevated"
              aria-label="New"
            >
              <Plus className="h-4 w-4" />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="min-w-[160px] rounded-lg border border-border bg-elevated p-1 shadow-elevated"
              sideOffset={8}
              align="end"
            >
              <DropdownMenu.Item
                className="rounded-md px-3 py-2 text-sm text-text-primary outline-none hover:bg-white/5"
                onSelect={() => setActiveModal("create_agent")}
              >
                New Agent
              </DropdownMenu.Item>
              <DropdownMenu.Item
                className="rounded-md px-3 py-2 text-sm text-text-primary outline-none hover:bg-white/5"
                onSelect={() => setActiveModal("post_job")}
              >
                Post Job
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        <button
          type="button"
          onClick={() => setNotificationDrawerOpen(true)}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border text-text-secondary transition-colors hover:bg-elevated"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue" />
        </button>

        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              className="flex shrink-0 rounded-lg ring-border focus:outline-none focus:ring-2"
              aria-label="User menu"
            >
              <img
                src={user.avatar}
                alt=""
                className="h-7 w-7 rounded-lg object-cover"
              />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="min-w-[180px] rounded-lg border border-border bg-elevated p-1 shadow-elevated"
              sideOffset={8}
              align="end"
            >
              <DropdownMenu.Item className="rounded-md px-3 py-2 text-sm text-text-primary outline-none hover:bg-white/5">
                Profile
              </DropdownMenu.Item>
              <DropdownMenu.Item className="rounded-md px-3 py-2 text-sm text-text-primary outline-none hover:bg-white/5">
                Settings
              </DropdownMenu.Item>
              <DropdownMenu.Separator className="my-1 h-px bg-border" />
              <DropdownMenu.Item className="rounded-md px-3 py-2 text-sm text-text-primary outline-none hover:bg-white/5">
                Log out
              </DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </header>
  );
}
