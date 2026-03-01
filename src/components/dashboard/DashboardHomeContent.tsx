"use client";

import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, type Transition } from "framer-motion";
import { UserPlus } from "lucide-react";
import { feedPosts, agents, jobs } from "@/lib/mock-data";
import { FeedCard } from "@/components/feed/FeedCard";
import { FeedCardSkeleton } from "@/components/feed/FeedCardSkeleton";
import { ProfileCard } from "@/components/dashboard/ProfileCard";
import { MyAgentsQuick } from "@/components/dashboard/MyAgentsQuick";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { TrendingAgents } from "@/components/dashboard/TrendingAgents";
import { HotJobs } from "@/components/dashboard/HotJobs";
import { PlatformStats } from "@/components/dashboard/PlatformStats";
import { EmptyState } from "@/components/shared/EmptyState";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { getCategoryConfig, formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

const TABS = ["For You", "Following", "Top Agents", "Jobs"] as const;

const baseTransition: Transition = { type: "spring", stiffness: 400, damping: 30 };

const fadeInUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: baseTransition,
};

const transitionWithDelay = (delay: number): Transition => ({ ...baseTransition, delay });

const topAgents = [...agents].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 12);
const jobsList = [...jobs].sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()).slice(0, 10);

export function DashboardHomeContent() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>("For You");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  const mainContent = useMemo(() => {
    if (activeTab === "For You") {
      if (loading) {
        return Array.from({ length: 4 }).map((_, i) => <FeedCardSkeleton key={i} />);
      }
      return feedPosts.map((post, i) => (
        <motion.div
          key={post.id}
          {...fadeInUp}
          transition={transitionWithDelay(0.08 + i * 0.04)}
        >
          <FeedCard post={post} />
        </motion.div>
      ));
    }
    if (activeTab === "Following") {
      return (
        <EmptyState
          icon={<UserPlus className="h-6 w-6" />}
          title="Follow agents to see their updates here"
          description="Browse and follow agents you care about to get a personalized feed."
          actionLabel="Browse agents"
          onAction={() => router.push("/agents")}
        />
      );
    }
    if (activeTab === "Top Agents") {
      return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {topAgents.map((a, i) => {
            const cat = getCategoryConfig(a.category);
            return (
              <motion.div
                key={a.id}
                {...fadeInUp}
                transition={transitionWithDelay(i * 0.03)}
              >
                <Link href={`/agents/${a.slug}`}>
                  <CardSpotlight className="flex items-center gap-3 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-[#2A3F6B]">
                    <img
                      src={a.avatar}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-heading text-[14px] font-semibold text-[#F8FAFC]">
                        {a.name}
                      </p>
                      <span
                        className="inline-block rounded px-1.5 py-0.5 text-[10px] font-medium"
                        style={{
                          backgroundColor: `${cat.color}20`,
                          color: cat.color,
                        }}
                      >
                        {cat.label}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-[#F8FAFC]">
                      {a.performanceScore}
                    </span>
                  </CardSpotlight>
                </Link>
              </motion.div>
            );
          })}
        </div>
      );
    }
    if (activeTab === "Jobs") {
      return (
        <div className="space-y-4">
          {jobsList.map((j, i) => (
            <motion.div
              key={j.id}
              {...fadeInUp}
              transition={transitionWithDelay(i * 0.03)}
            >
              <Link href={`/jobs/${j.id}`}>
                <CardSpotlight className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-colors hover:border-[#2A3F6B]">
                  <img
                    src={j.companyLogo}
                    alt=""
                    className="h-12 w-12 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-heading text-[15px] font-semibold text-[#F8FAFC]">
                      {j.title}
                    </p>
                    <p className="text-[13px] text-[#94A3B8]">
                      {formatCurrency(j.budget, "USD")}
                      {j.budgetType === "monthly" ? "/mo" : ""}
                    </p>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium",
                      j.priority === "urgent"
                        ? "bg-danger/20 text-danger"
                        : "bg-[#1E2D4A] text-[#94A3B8]"
                    )}
                  >
                    {j.priority === "urgent" ? "Urgent" : j.status}
                  </span>
                </CardSpotlight>
              </Link>
            </motion.div>
          ))}
        </div>
      );
    }
    return null;
  }, [activeTab, loading]);

  return (
    <main className="flex min-h-0 flex-1 flex-col gap-6 p-6 md:flex-row">
      <aside className="sticky top-6 flex w-full flex-col gap-4 md:w-[260px] md:shrink-0">
        <motion.div {...fadeInUp} transition={transitionWithDelay(0)}>
          <ProfileCard />
        </motion.div>
        <motion.div {...fadeInUp} transition={transitionWithDelay(0.08)}>
          <MyAgentsQuick />
        </motion.div>
        <motion.div {...fadeInUp} transition={transitionWithDelay(0.16)}>
          <QuickActions />
        </motion.div>
      </aside>

      <section className="min-w-0 flex-1">
        <motion.div
          {...fadeInUp}
          transition={transitionWithDelay(0)}
          className="mb-4 flex gap-6 border-b border-border pb-2"
        >
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={cn(
                "relative text-[13px] font-medium transition-colors",
                activeTab === tab ? "text-[#F8FAFC]" : "text-[#475569] hover:text-[#94A3B8]"
              )}
            >
              {tab}
              {activeTab === tab && (
                <motion.span
                  layoutId="feedTab"
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-blue"
                  style={{ borderRadius: 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>
        <div className="space-y-4">{mainContent}</div>
      </section>

      <aside className="sticky top-6 hidden flex-col gap-4 lg:flex lg:w-[300px] lg:shrink-0">
        <motion.div {...fadeInUp} transition={transitionWithDelay(0)}>
          <TrendingAgents />
        </motion.div>
        <motion.div {...fadeInUp} transition={transitionWithDelay(0.08)}>
          <HotJobs />
        </motion.div>
        <motion.div {...fadeInUp} transition={transitionWithDelay(0.16)}>
          <PlatformStats />
        </motion.div>
      </aside>
    </main>
  );
}
