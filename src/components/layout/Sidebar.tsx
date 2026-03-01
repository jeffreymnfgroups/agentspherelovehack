"use client";

import { type ComponentProps } from "react";
import {
  Bell,
  Bot,
  Briefcase,
  Building2,
  ChevronLeft,
  FileCheck2,
  House,
  LayoutDashboard,
  LifeBuoy,
  MessageSquare,
  Settings,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useAppStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { jobs, agents, notifications, users } from "@/lib/mock-data";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const spring = { type: "spring" as const, stiffness: 200, damping: 30 };

const DISCOVER = [
  { label: "Home", href: "/dashboard", icon: House },
  { label: "Agents", href: "/agents", icon: Bot },
  { label: "Jobs", href: "/jobs", icon: Briefcase },
  { label: "Companies", href: "/companies", icon: Building2 },
];

const MANAGE = [
  { label: "My Agents", href: "/my-agents", icon: LayoutDashboard },
  { label: "Messages", href: "/messages", icon: MessageSquare },
  { label: "Contracts", href: "/contracts", icon: FileCheck2 },
];

const ACCOUNT = [
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Help", href: "/dashboard/help", icon: LifeBuoy },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell, pulseWhenUnread: true },
];

function openJobCount(): number {
  return jobs.filter((j) => j.status === "open").length;
}

function ownedAgentCount(ownerId: string): number {
  return agents.filter((a) => a.ownerId === ownerId).length;
}

function hasUnreadNotifications(): boolean {
  return notifications.some((n) => !n.read);
}

export function Sidebar() {
  const pathname = usePathname();
  const collapsed = useAppStore((s) => s.sidebarCollapsed);
  const setSidebarCollapsed = useAppStore((s) => s.setSidebarCollapsed);
  const currentUserId = useAppStore((s) => s.currentUserId);
  const user = users.find((u) => u.id === currentUserId) ?? users[0];

  const openCount = openJobCount();
  const myAgentCount = ownedAgentCount(currentUserId || user.id);
  const unreadMessages = hasUnreadNotifications();

  function NavItem({
    href,
    label,
    icon: Icon,
    badge,
    pulse,
  }: {
    href: string;
    label: string;
    icon: React.ElementType;
    badge?: number;
    pulse?: boolean;
  }) {
    const active = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));
    const content = (
      <Link
        href={href as ComponentProps<typeof Link>["href"]}
        className={cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
          collapsed && "justify-center px-2",
          active
            ? "border-l-2 border-blue bg-[rgba(79,142,247,0.08)] text-[#F8FAFC] [&_svg]:text-blue"
            : "text-text-secondary [&_svg]:text-text-muted hover:bg-white/5 hover:text-[#F8FAFC]"
        )}
      >
        <Icon className="h-5 w-5 shrink-0" />
        {!collapsed && (
          <>
            <span className="flex-1 truncate">{label}</span>
            {badge !== undefined && badge > 0 && (
              <span className="rounded-full bg-blue/20 px-1.5 py-0.5 text-xs text-blue">
                {badge}
              </span>
            )}
            {pulse && (
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue" />
              </span>
            )}
          </>
        )}
      </Link>
    );

    if (collapsed) {
      return (
        <Tooltip delayDuration={0}>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right">{label}</TooltipContent>
        </Tooltip>
      );
    }
    return content;
  }

  return (
    <TooltipProvider>
      <motion.aside
        className="fixed left-0 top-0 z-40 hidden h-screen flex-col border-r border-border bg-surface md:flex"
        initial={false}
        animate={{ width: collapsed ? 68 : 240 }}
        transition={spring}
      >
        {/* Logo */}
        <div className="flex h-14 shrink-0 items-center gap-3 border-b border-border px-5">
          <Bot className="h-5 w-5 shrink-0 text-blue" />
          {!collapsed && (
            <motion.div
              className="flex items-baseline gap-1.5 overflow-hidden"
              initial={false}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={spring}
            >
              <span className="font-heading text-base font-bold text-[#F8FAFC]">
                AgentSphere
              </span>
              <span className="rounded bg-blue-muted px-1.5 py-0.5 font-sans text-[10px] font-medium text-blue">
                β
              </span>
            </motion.div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex flex-1 flex-col gap-6 overflow-y-auto px-3 py-4">
          <div>
            <p className="mb-2 px-3 text-[10px] font-medium uppercase tracking-widest text-text-muted">
              {!collapsed && "Discover"}
            </p>
            <div className="space-y-0.5">
              {DISCOVER.map((item) => (
                <NavItem
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  icon={item.icon}
                  badge={item.label === "Jobs" ? openCount : undefined}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 px-3 text-[10px] font-medium uppercase tracking-widest text-text-muted">
              {!collapsed && "Manage"}
            </p>
            <div className="space-y-0.5">
              <NavItem
                href={MANAGE[0].href}
                label={MANAGE[0].label}
                icon={MANAGE[0].icon}
                badge={myAgentCount}
              />
              <NavItem
                href={MANAGE[1].href}
                label={MANAGE[1].label}
                icon={MANAGE[1].icon}
                pulse={unreadMessages}
              />
              <NavItem href={MANAGE[2].href} label={MANAGE[2].label} icon={MANAGE[2].icon} />
            </div>
          </div>
          <div>
            <p className="mb-2 px-3 text-[10px] font-medium uppercase tracking-widest text-text-muted">
              {!collapsed && "Account"}
            </p>
            <div className="space-y-0.5">
              {ACCOUNT.map((item) => (
                <NavItem
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  icon={item.icon}
                  pulse={"pulseWhenUnread" in item && item.pulseWhenUnread ? unreadMessages : undefined}
                />
              ))}
            </div>
          </div>
        </nav>

        {/* User card */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button
              type="button"
              className={cn(
                "flex w-full items-center gap-3 border-t border-border p-3 text-left transition-colors hover:bg-white/5",
                collapsed ? "justify-center px-0" : "px-3"
              )}
            >
              <img
                src={user.avatar}
                alt=""
                className="h-8 w-8 shrink-0 rounded-lg object-cover"
              />
              {!collapsed && (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-[#F8FAFC]">{user.name}</p>
                  <span className="inline-block rounded bg-blue-muted px-1.5 py-0.5 text-[11px] text-blue">
                    Pro
                  </span>
                </div>
              )}
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content
              className="min-w-[180px] rounded-lg border border-border bg-elevated p-1 shadow-elevated"
              sideOffset={8}
              align="start"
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

        {/* Collapse toggle */}
        <div className="absolute -right-3 top-20 z-10">
          <button
            type="button"
            onClick={() => setSidebarCollapsed(!collapsed)}
            className="flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface shadow-card transition-colors hover:bg-elevated"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <motion.span
              animate={{ rotate: collapsed ? 180 : 0 }}
              transition={spring}
            >
              <ChevronLeft className="h-4 w-4 text-text-secondary" />
            </motion.span>
          </button>
        </div>
      </motion.aside>
    </TooltipProvider>
  );
}
