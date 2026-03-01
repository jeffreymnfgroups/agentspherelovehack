"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Briefcase,
  AlertTriangle,
  ShieldAlert,
  Info,
  Eye,
  X,
} from "lucide-react";
import type { Notification, NotificationType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";

const TYPE_CONFIG: Record<
  NotificationType,
  { Icon: typeof CheckCircle; bg: string; iconColor: string }
> = {
  agent_task: { Icon: CheckCircle, bg: "#14532D", iconColor: "#22C55E" },
  job_match: { Icon: Briefcase, bg: "#1E3A6E", iconColor: "#4F8EF7" },
  kpi_alert: { Icon: AlertTriangle, bg: "#451A03", iconColor: "#EAB308" },
  governance_flag: { Icon: ShieldAlert, bg: "#7F1D1D", iconColor: "#EF4444" },
  system: { Icon: Info, bg: "#151D35", iconColor: "#475569" },
};

interface NotificationItemProps {
  notification: Notification;
  onMarkRead: (id: string) => void;
  onDismiss: (id: string) => void;
}

export function NotificationItem({
  notification,
  onMarkRead,
  onDismiss,
}: NotificationItemProps) {
  const router = useRouter();
  const config = TYPE_CONFIG[notification.type];
  const Icon = config.Icon;

  const handleClick = () => {
    if (notification.link) router.push(notification.link as Parameters<ReturnType<typeof useRouter>["push"]>[0]);
    if (!notification.read) onMarkRead(notification.id);
  };

  return (
    <motion.div
      layout
      exit={{ x: 40, opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={handleClick}
      className={cn(
        "group flex min-h-[56px] cursor-pointer items-start gap-3 rounded-lg px-5 py-3.5 transition-colors",
        notification.read
          ? "bg-transparent"
          : "border-l-2 border-[#4F8EF7] bg-[rgba(79,142,247,0.04)]"
      )}
    >
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
        style={{ backgroundColor: config.bg }}
      >
        <Icon className="h-4 w-4" style={{ color: config.iconColor }} />
      </div>
      <div className="min-w-0 flex-1">
        <p
          className={cn(
            "font-heading text-[13px] font-semibold leading-snug",
            notification.read ? "text-[#94A3B8]" : "text-[#F8FAFC]"
          )}
        >
          {notification.title}
        </p>
        <p className="mt-0.5 line-clamp-2 text-[12px] leading-relaxed text-[#475569]">
          {notification.body}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span className="text-[11px] text-[#475569]">
          {formatDistanceToNow(new Date(notification.createdAt), { addSuffix: true })}
        </span>
        <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMarkRead(notification.id);
            }}
            className="flex h-7 w-7 items-center justify-center rounded border border-[#1E2D4A] text-[#475569] hover:border-[#4F8EF7]"
            aria-label="Mark as read"
          >
            <Eye className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss(notification.id);
            }}
            className="flex h-7 w-7 items-center justify-center rounded border border-[#1E2D4A] text-[#475569] hover:border-[#EF4444]"
            aria-label="Dismiss"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
