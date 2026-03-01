"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { notifications as initialNotifications } from "@/lib/mock-data";
import type { Notification, NotificationType } from "@/lib/types";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { NotificationItem } from "./NotificationItem";
import { cn } from "@/lib/utils";
import {
  isToday,
  isYesterday,
  subDays,
  startOfDay,
} from "date-fns";

type FilterPill = "All" | "Unread" | "Agents" | "Jobs" | "System";

function groupByDate(notifications: Notification[]) {
  const groups: { label: "Today" | "Yesterday" | "This Week"; items: Notification[] }[] = [];
  const today: Notification[] = [];
  const yesterday: Notification[] = [];
  const week: Notification[] = [];
  const now = new Date();
  for (const n of notifications) {
    const d = new Date(n.createdAt);
    if (isToday(d)) today.push(n);
    else if (isYesterday(d)) yesterday.push(n);
    else if (d >= startOfDay(subDays(now, 7))) week.push(n);
  }
  if (today.length) groups.push({ label: "Today", items: today });
  if (yesterday.length) groups.push({ label: "Yesterday", items: yesterday });
  if (week.length) groups.push({ label: "This Week", items: week });
  return groups;
}

function filterByPill(notifications: Notification[], pill: FilterPill): Notification[] {
  if (pill === "All") return notifications;
  if (pill === "Unread") return notifications.filter((n) => !n.read);
  if (pill === "Agents") return notifications.filter((n) => n.type === "agent_task");
  if (pill === "Jobs") return notifications.filter((n) => n.type === "job_match");
  if (pill === "System")
    return notifications.filter((n) =>
      ["system", "kpi_alert", "governance_flag"].includes(n.type)
    );
  return notifications;
}

export function NotificationsDrawer() {
  const open = useAppStore((s) => s.notificationDrawerOpen);
  const setNotificationDrawerOpen = useAppStore((s) => s.setNotificationDrawerOpen);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [filter, setFilter] = useState<FilterPill>("All");

  const filtered = useMemo(
    () => filterByPill(notifications, filter),
    [notifications, filter]
  );
  const grouped = useMemo(() => groupByDate(filtered), [filtered]);
  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  );

  const markRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };
  const dismiss = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };
  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <Sheet open={open} onOpenChange={setNotificationDrawerOpen}>
      <SheetContent
        side="right"
        showCloseButton={true}
        className="w-[400px] border-l border-[#1E2D4A] bg-[#0F1629] p-0 sm:max-w-[400px]"
      >
        <SheetHeader className="flex h-14 shrink-0 flex-row items-center justify-between border-b border-[#1E2D4A] px-5 py-0">
          <div className="flex items-center gap-2">
            <SheetTitle className="font-heading text-[16px] font-semibold text-[#F8FAFC]">
              Notifications
            </SheetTitle>
            {unreadCount > 0 && (
              <span className="rounded-full bg-[#4F8EF7] px-2 py-0.5 text-xs font-medium text-white">
                {unreadCount}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={markAllRead}
            className="text-[12px] text-[#4F8EF7] hover:underline"
          >
            Mark all read
          </button>
        </SheetHeader>

        <div className="flex shrink-0 gap-1 border-b border-[#1E2D4A] px-4 py-2">
          {(["All", "Unread", "Agents", "Jobs", "System"] as const).map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => setFilter(pill)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[12px] transition-colors",
                filter === pill
                  ? "bg-[#151D35] text-[#F8FAFC]"
                  : "text-[#475569] hover:bg-[#151D35] hover:text-[#94A3B8]"
              )}
            >
              {pill}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <Bell className="h-10 w-10 text-[#1E2D4A]" />
              <p className="mt-2 text-[14px] text-[#475569]">You&apos;re all caught up</p>
            </div>
          ) : (
            <>
              {grouped.map(({ label, items }) => (
                <div key={label}>
                  <div className="px-5 py-2 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                    {label}
                  </div>
                  <AnimatePresence mode="popLayout">
                    {items.map((n) => (
                      <NotificationItem
                        key={n.id}
                        notification={n}
                        onMarkRead={markRead}
                        onDismiss={dismiss}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              ))}
            </>
          )}
        </div>

        <footer className="shrink-0 border-t border-[#1E2D4A] px-5 py-4 text-center">
          <a
            href="/dashboard/notifications"
            className="text-[13px] text-[#4F8EF7] hover:underline"
          >
            View All Notifications →
          </a>
        </footer>
      </SheetContent>
    </Sheet>
  );
}
