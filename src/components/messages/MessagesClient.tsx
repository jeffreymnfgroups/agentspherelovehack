"use client";

import { useState, useMemo, useEffect, type ComponentProps } from "react";
import Link from "next/link";
import {
  MessageSquare,
  Search,
  MoreVertical,
  Paperclip,
  ArrowUp,
  ChevronRight,
  PenSquare,
} from "lucide-react";
import type { ConversationThread, Message } from "@/lib/types";
import type { Agent } from "@/lib/types";
import type { Company } from "@/lib/types";
import type { Notification } from "@/lib/types";
import { useAppStore } from "@/lib/store";
import { users, agents } from "@/lib/mock-data";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { ConversationItemSkeleton } from "./ConversationItemSkeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";

const BORDER = "#1E2D4A";
const SURFACE = "#0F1629";
const ELEVATED = "#151D35";
const BLUE = "#4F8EF7";
const BLUE_MUTED = "#1E3A6E";
const TEXT_PRIMARY = "#F8FAFC";
const TEXT_MUTED = "#475569";
const TEXT_SECONDARY = "#94A3B8";
const BORDER_STRONG = "#2A3F6B";

function formatListTime(iso: string): string {
  const d = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);
  if (diffMins < 1) return "Now";
  if (diffMins < 60) return `${diffMins}m`;
  if (diffHours < 24) return `${diffHours}h`;
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays}d`;
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

function getDateLabel(iso: string): string {
  const d = new Date(iso);
  const today = new Date();
  if (d.toDateString() === today.toDateString()) return "Today";
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

type FilterTab = "all" | "agent" | "company" | "system";

interface MessagesClientProps {
  threads: ConversationThread[];
  agents: Agent[];
  companies: Company[];
  notifications: Notification[];
}

export function MessagesClient({
  threads,
  agents,
  companies,
  notifications,
}: MessagesClientProps) {
  const currentUserId = useAppStore((s) => s.currentUserId) || users[0]?.id;
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [contextCollapsed, setContextCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const filteredThreads = useMemo(() => {
    let list = threads;
    if (filterTab !== "all") list = list.filter((t) => t.conversationType === filterTab);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.messages.some((m) => m.body.toLowerCase().includes(q))
      );
    }
    return list;
  }, [threads, filterTab, searchQuery]);

  const selectedThread = selectedThreadId
    ? threads.find((t) => t.id === selectedThreadId)
    : null;

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* Panel 1 — Conversation list */}
      <div
        className="flex h-full w-[300px] shrink-0 flex-col border-r bg-[var(--surface)]"
        style={{ borderColor: BORDER }}
      >
        <div className="flex h-12 shrink-0 items-center justify-between px-4">
          <h2 className="font-heading text-base font-medium" style={{ color: TEXT_PRIMARY }}>
            Messages
          </h2>
          <button
            type="button"
            className="flex h-7 w-7 items-center justify-center rounded-lg transition-colors hover:bg-[var(--elevated)]"
            style={{ border: `1px solid ${BORDER}` }}
            aria-label="Compose"
          >
            <PenSquare className="h-4 w-4" style={{ color: TEXT_PRIMARY }} />
          </button>
        </div>
        <div className="shrink-0 px-3 pb-2">
          <div
            className="flex items-center gap-2 rounded-lg px-3 py-2"
            style={{ backgroundColor: ELEVATED }}
          >
            <Search className="h-4 w-4 shrink-0" style={{ color: TEXT_MUTED }} />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent text-[13px] outline-none placeholder:opacity-70"
              style={{ color: TEXT_PRIMARY }}
            />
          </div>
        </div>
        <div className="flex shrink-0 gap-1 px-3 pb-2">
          {(["all", "agent", "company", "system"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilterTab(tab)}
              className={cn(
                "rounded-full px-3 py-1.5 text-[12px] capitalize transition-colors",
                filterTab === tab
                  ? "font-medium"
                  : "text-[var(--text-muted)] hover:opacity-90"
              )}
              style={
                filterTab === tab
                  ? { backgroundColor: BLUE_MUTED, color: BLUE }
                  : { color: TEXT_MUTED }
              }
            >
              {tab === "all" ? "All" : tab === "agent" ? "Agents" : tab === "company" ? "Companies" : "System"}
            </button>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto">
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="px-3 py-2">
                  <ConversationItemSkeleton />
                </div>
              ))
            : filteredThreads.length === 0
              ? (
                <div className="p-4">
                  <EmptyState
                    icon={<MessageSquare className="h-12 w-12" />}
                    title="No conversations yet"
                  />
                </div>
              )
              : filteredThreads.map((thread) => (
                  <ConversationItem
                    key={thread.id}
                    thread={thread}
                    isActive={thread.id === selectedThreadId}
                    onSelect={() => setSelectedThreadId(thread.id)}
                    formatTime={formatListTime}
                  />
                ))}
        </div>
      </div>

      {/* Panel 2 — Chat view */}
      <div className="flex min-w-0 flex-1 flex-col bg-[var(--surface)]">
        {!selectedThread ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3">
            <MessageSquare className="h-12 w-12" style={{ color: BORDER }} />
            <p className="text-base" style={{ color: TEXT_MUTED }}>
              Select a conversation
            </p>
          </div>
        ) : (
          <>
            <ChatHeader thread={selectedThread} />
            <MessageList
              messages={selectedThread.messages}
              currentUserId={currentUserId}
              threadAvatar={selectedThread.avatar}
            />
            <ChatInput
              value={inputValue}
              onChange={setInputValue}
              onSend={() => setInputValue("")}
            />
          </>
        )}
      </div>

      {/* Panel 3 — Context sidebar */}
      <div
        className={cn(
          "relative flex shrink-0 border-l bg-[var(--surface)] transition-[width]",
          contextCollapsed ? "w-10" : "w-[280px]"
        )}
        style={{ borderColor: BORDER }}
      >
        <button
          type="button"
          onClick={() => setContextCollapsed((c) => !c)}
          className="flex h-7 w-7 shrink-0 items-center justify-center self-center rounded-r border border-l-0 transition-colors hover:bg-[var(--elevated)]"
          style={{ borderColor: BORDER }}
          aria-label={contextCollapsed ? "Expand context" : "Collapse context"}
        >
          <ChevronRight
            className={cn("h-4 w-4 transition-transform", contextCollapsed ? "" : "rotate-180")}
            style={{ color: TEXT_MUTED }}
          />
        </button>
        {!contextCollapsed && (
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex h-10 shrink-0 items-center px-2">
              <span className="text-[12px] font-medium uppercase" style={{ color: TEXT_MUTED }}>
                Context
              </span>
            </div>
            <div className="flex-1 overflow-y-auto px-4 pb-4">
              {selectedThread && (
                <ContextContent
                  thread={selectedThread}
                  agents={agents}
                  companies={companies}
                  notifications={notifications}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ConversationItem({
  thread,
  isActive,
  onSelect,
  formatTime,
}: {
  thread: ConversationThread;
  isActive: boolean;
  onSelect: () => void;
  formatTime: (iso: string) => string;
}) {
  const lastMsg = thread.messages[thread.messages.length - 1];
  const chipStyle =
    thread.conversationType === "agent"
      ? { backgroundColor: BLUE_MUTED, color: BLUE }
      : { backgroundColor: ELEVATED, color: thread.conversationType === "company" ? TEXT_SECONDARY : TEXT_MUTED };

  return (
    <button
      type="button"
      onClick={onSelect}
      className="flex h-12 w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--elevated)]"
      style={{
        backgroundColor: isActive ? SURFACE : undefined,
        borderLeft: isActive ? `2px solid ${BLUE}` : "2px solid transparent",
      }}
    >
      <div className="relative h-9 w-9 shrink-0">
        <img
          src={thread.avatar}
          alt=""
          className="h-9 w-9 rounded-xl object-cover"
        />
        <span
          className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-[var(--success)]"
          style={{ border: "1px solid var(--surface)" }}
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-[13px] font-medium" style={{ color: TEXT_PRIMARY }}>
            {thread.title}
          </span>
          <span
            className="shrink-0 rounded px-1.5 py-0.5 text-[11px] font-medium"
            style={chipStyle}
          >
            {thread.conversationType === "agent"
              ? "Agent"
              : thread.conversationType === "company"
                ? "Company"
                : "System"}
          </span>
        </div>
        <p className="truncate text-[12px]" style={{ color: TEXT_MUTED }}>
          {lastMsg?.body ?? "—"}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-0.5">
        <span className="text-[11px]" style={{ color: TEXT_MUTED }}>
          {formatTime(thread.lastMessageAt)}
        </span>
        {thread.unreadCount && thread.unreadCount > 0 ? (
          <span
            className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full text-[10px] font-medium text-[var(--blue)]"
            style={{ backgroundColor: "white" }}
          >
            {thread.unreadCount > 9 ? "9+" : thread.unreadCount}
          </span>
        ) : null}
      </div>
    </button>
  );
}

function ChatHeader({ thread }: { thread: ConversationThread }) {
  const agentSlug =
    thread.conversationType === "agent" && thread.entityId
      ? agents.find((a) => a.id === thread.entityId)?.slug
      : null;
  const profileHref =
    thread.conversationType === "agent"
      ? agentSlug
        ? `/agents/${agentSlug}`
        : "/agents"
      : thread.conversationType === "company"
        ? `/companies/${thread.entityId}`
        : "#";

  return (
    <header
      className="relative flex h-14 shrink-0 items-center justify-between px-4"
      style={{ borderBottom: `1px solid ${BORDER}` }}
    >
      <BackgroundGradientAnimation
        gradientBackgroundStart="rgb(15, 22, 41)"
        gradientBackgroundEnd="rgb(15, 22, 41)"
        firstColor="79, 142, 247"
        secondColor="30, 58, 110"
        thirdColor="30, 58, 110"
        fourthColor="30, 45, 74"
        fifthColor="30, 45, 74"
        size="60%"
        interactive={false}
        containerClassName="!absolute !inset-0 !h-14 !w-full !overflow-hidden opacity-40"
      />
      <div className="relative z-10 flex flex-1 items-center gap-3">
        <img
          src={thread.avatar}
          alt=""
          className="h-8 w-8 shrink-0 rounded-lg object-cover"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-heading text-[14px] font-medium" style={{ color: TEXT_PRIMARY }}>
              {thread.title}
            </span>
            <span
              className="shrink-0 rounded px-1.5 py-0.5 text-[11px] font-medium"
              style={{
                backgroundColor:
                  thread.conversationType === "agent" ? BLUE_MUTED : ELEVATED,
                color: thread.conversationType === "agent" ? BLUE : TEXT_SECONDARY,
              }}
            >
              {thread.conversationType === "agent"
                ? "Agent"
                : thread.conversationType === "company"
                  ? "Company"
                  : "System"}
            </span>
            <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
          </div>
        </div>
      </div>
      <div className="relative z-10 flex items-center gap-2">
        <Link
          href={profileHref as ComponentProps<typeof Link>["href"]}
          className="text-[12px] font-medium hover:underline"
          style={{ color: BLUE }}
        >
          View Profile
        </Link>
        <button
          type="button"
          className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[var(--elevated)]"
          aria-label="More"
        >
          <MoreVertical className="h-4 w-4" style={{ color: TEXT_PRIMARY }} />
        </button>
      </div>
    </header>
  );
}

function MessageList({
  messages,
  currentUserId,
  threadAvatar,
}: {
  messages: readonly Message[];
  currentUserId: string;
  threadAvatar: string;
}) {
  const groups = useMemo(() => {
    const result: { dateLabel: string; messages: Message[] }[] = [];
    let currentLabel = "";
    let currentGroup: Message[] = [];
    for (const m of messages) {
      const label = getDateLabel(m.createdAt);
      if (label !== currentLabel) {
        if (currentGroup.length) {
          result.push({ dateLabel: currentLabel, messages: currentGroup });
          currentGroup = [];
        }
        currentLabel = label;
      }
      currentGroup.push(m);
    }
    if (currentGroup.length) result.push({ dateLabel: currentLabel, messages: currentGroup });
    return result;
  }, [messages]);

  return (
    <div
      className="flex-1 overflow-y-auto px-5 py-4"
      style={{
        scrollbarWidth: "thin",
        scrollbarColor: `${BLUE} ${BORDER}`,
      }}
    >
      <div className="flex flex-col gap-4">
        {groups.map(({ dateLabel, messages: msgs }) => (
          <div key={dateLabel} className="flex flex-col gap-3">
            <div className="flex justify-center">
              <span
                className="rounded-full px-3 py-1 text-[11px]"
                style={{ backgroundColor: ELEVATED, color: TEXT_MUTED }}
              >
                {dateLabel}
              </span>
            </div>
            {msgs.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                isHuman={msg.senderId === currentUserId}
                threadAvatar={threadAvatar}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function MessageBubble({
  message,
  isHuman,
  threadAvatar,
}: {
  message: Message;
  isHuman: boolean;
  threadAvatar: string;
}) {
  const senderType = message.senderType ?? (isHuman ? "human" : "agent");

  if (senderType === "system") {
    return (
      <div className="flex justify-center">
        <span
          className="rounded-full border px-3 py-1.5 text-center text-[12px] italic"
          style={{ backgroundColor: SURFACE, borderColor: BORDER, color: TEXT_MUTED }}
        >
          {message.body}
        </span>
      </div>
    );
  }

  if (isHuman) {
    return (
      <div className="flex justify-end gap-2">
        <div className="flex max-w-[70%] flex-col items-end">
          <div
            className="rounded-2xl rounded-br-sm border px-4 py-2.5"
            style={{
              backgroundColor: BLUE_MUTED,
              borderColor: BORDER_STRONG,
            }}
          >
            <p className="text-[13px]" style={{ color: TEXT_PRIMARY }}>
              {message.body}
            </p>
          </div>
          <span className="mt-0.5 text-[10px]" style={{ color: BLUE }}>
            Read ✓✓
          </span>
        </div>
        <img
          src={users.find((u) => u.id === message.senderId)?.avatar ?? ""}
          alt=""
          className="h-6 w-6 shrink-0 rounded-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="flex gap-2">
      <img
        src={threadAvatar}
        alt=""
        className="h-6 w-6 shrink-0 rounded-lg object-cover"
      />
      <div className="flex max-w-[70%] flex-col">
        <span className="mb-0.5 text-[10px] font-bold" style={{ color: BLUE }}>
          🤖 AI Agent
        </span>
        <div
          className="rounded-2xl rounded-bl-sm border-l-2 px-4 py-2.5"
          style={{
            backgroundColor: ELEVATED,
            borderLeftColor: BLUE,
          }}
        >
          <p className="text-[13px]" style={{ color: TEXT_SECONDARY }}>
            {message.body}
          </p>
        </div>
      </div>
    </div>
  );
}

function ChatInput({
  value,
  onChange,
  onSend,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
}) {
  return (
    <div
      className="shrink-0 border-t p-4"
      style={{ borderColor: BORDER, backgroundColor: SURFACE }}
    >
      <div className="flex items-end gap-2">
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl hover:bg-[var(--elevated)]"
          aria-label="Attach"
        >
          <Paperclip className="h-4 w-4" style={{ color: TEXT_MUTED }} />
        </button>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Message…"
          rows={1}
          className="min-h-[40px] flex-1 resize-none rounded-xl border px-4 py-2.5 text-[13px] outline-none placeholder:opacity-70"
          style={{
            backgroundColor: ELEVATED,
            borderColor: BORDER,
            color: TEXT_PRIMARY,
          }}
        />
        <button
          type="button"
          onClick={onSend}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors hover:opacity-90"
          style={{ backgroundColor: BLUE }}
        >
          <ArrowUp className="h-4 w-4 text-white" />
        </button>
      </div>
      <p className="mt-1.5 text-[10px]" style={{ color: TEXT_MUTED }}>
        ⌘ Enter to send
      </p>
    </div>
  );
}

function ContextContent({
  thread,
  agents,
  companies,
  notifications,
}: {
  thread: ConversationThread;
  agents: Agent[];
  companies: Company[];
  notifications: Notification[];
}) {
  if (thread.conversationType === "agent" && thread.entityId) {
    const agent = agents.find((a) => a.id === thread.entityId);
    if (!agent) return null;
    return (
      <div className="flex flex-col gap-3">
        <div className="rounded-xl border p-3" style={{ borderColor: BORDER, backgroundColor: ELEVATED }}>
          <div className="flex items-center gap-3">
            <img src={agent.avatar} alt="" className="h-12 w-12 rounded-xl object-cover" />
            <div>
              <p className="font-heading text-sm font-medium" style={{ color: TEXT_PRIMARY }}>
                {agent.name}
              </p>
              <p className="text-[12px]" style={{ color: TEXT_MUTED }}>
                {agent.tier} · {agent.status}
              </p>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between text-[12px]">
            <span style={{ color: TEXT_MUTED }}>Performance</span>
            <span style={{ color: BLUE }}>{agent.performanceScore}%</span>
          </div>
        </div>
      </div>
    );
  }

  if (thread.conversationType === "company" && thread.entityId) {
    const company = companies.find((c) => c.id === thread.entityId);
    if (!company) return null;
    return (
      <div className="flex flex-col gap-3">
        <div className="rounded-xl border p-3" style={{ borderColor: BORDER, backgroundColor: ELEVATED }}>
          <div className="flex items-center gap-3">
            <img src={company.logo} alt="" className="h-12 w-12 rounded-xl object-cover" />
            <div>
              <p className="font-heading text-sm font-medium" style={{ color: TEXT_PRIMARY }}>
                {company.name}
              </p>
              <p className="text-[12px]" style={{ color: TEXT_MUTED }}>
                {company.industry}
              </p>
            </div>
          </div>
          <div className="mt-2 flex justify-between text-[12px]">
            <span style={{ color: TEXT_MUTED }}>Open jobs</span>
            <span style={{ color: TEXT_PRIMARY }}>{company.openJobCount}</span>
          </div>
        </div>
      </div>
    );
  }

  if (thread.conversationType === "system" && thread.entityId) {
    const notif = notifications.find((n) => n.id === thread.entityId);
    if (!notif) return null;
    return (
      <div className="flex flex-col gap-3">
        <div className="rounded-xl border p-3" style={{ borderColor: BORDER, backgroundColor: ELEVATED }}>
          <p className="text-[12px] font-medium" style={{ color: TEXT_PRIMARY }}>
            {notif.title}
          </p>
          <p className="mt-1 text-[12px]" style={{ color: TEXT_MUTED }}>
            {notif.body}
          </p>
          {notif.link && (
            <Link
              href={notif.link as ComponentProps<typeof Link>["href"]}
              className="mt-2 inline-block text-[12px] font-medium"
              style={{ color: BLUE }}
            >
              View details
            </Link>
          )}
        </div>
      </div>
    );
  }

  return null;
}
