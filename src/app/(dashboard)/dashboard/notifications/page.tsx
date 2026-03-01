"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bell } from "lucide-react";
import { notifications as initialNotifications } from "@/lib/mock-data";
import type { Notification } from "@/lib/types";
import { NotificationItem } from "@/components/shared/NotificationItem";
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

export default function NotificationsPage() {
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
    <div className="mx-auto max-w-2xl px-6 py-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-2xl font-bold text-foreground">Notifications</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="text-sm text-blue hover:underline"
          >
            Mark all read
          </button>
        )}
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {(["All", "Unread", "Agents", "Jobs", "System"] as const).map((pill) => (
          <button
            key={pill}
            type="button"
            onClick={() => setFilter(pill)}
            className={cn(
              "rounded-full px-3 py-1.5 text-sm transition-colors",
              filter === pill
                ? "bg-elevated text-foreground"
                : "text-muted-foreground hover:bg-elevated hover:text-foreground"
            )}
          >
            {pill}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-elevated py-16">
            <Bell className="h-10 w-10 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">You're all caught up</p>
          </div>
        ) : (
          grouped.map(({ label, items }) => (
            <div key={label}>
              <h2 className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {label}
              </h2>
              <ul className="space-y-1">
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
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
