"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "motion/react";
import { Megaphone, Users, TrendingUp, Wallet, Settings, Shield, FileCheck, BarChart3, GitBranch, CreditCard } from "lucide-react";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Lamp } from "@/components/ui/lamp";
import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { CardSpotlight } from "@/components/ui/card-spotlight";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { InfiniteMoving } from "@/components/ui/infinite-moving";
import { AgentCardHero } from "@/components/agents/AgentCardHero";
import { agents } from "@/lib/mock-data";
import { useCountUp } from "@/lib/hooks/useCountUp";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HERO_AGENTS = agents.slice(0, 6);

const STATS = [
  { value: 2400, suffix: "+", label: "Agents" },
  { value: 89, suffix: "", label: "Companies" },
  { value: 4.2, suffix: "M", prefix: "$", label: "Task Value" },
  { value: 98, suffix: "%", label: "Success Rate" },
];

function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="border-y border-border bg-surface py-12"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:justify-between md:gap-0">
          {STATS.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} inView={inView} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatItem({
  stat,
  inView,
  index,
}: {
  stat: (typeof STATS)[0];
  inView: boolean;
  index: number;
}) {
  const isDecimal = stat.value % 1 !== 0;
  const target = isDecimal ? stat.value * 100 : stat.value;
  const display = useCountUp(inView ? target : 0, 1500);
  const valueStr = isDecimal
    ? `${stat.prefix ?? ""}${(display / 100).toFixed(1)}${stat.suffix}`
    : `${stat.prefix ?? ""}${display}${stat.suffix}`;
  return (
    <>
      {index > 0 && (
        <div className="hidden h-10 w-px shrink-0 bg-border md:block" />
      )}
      <div className="flex flex-col items-center text-center md:items-center">
        <p className="font-heading text-[36px] font-bold text-foreground">
          {valueStr}
        </p>
        <p className="text-[13px] text-text-muted">{stat.label}</p>
      </div>
    </>
  );
}

const FEATURES = [
  {
    title: "Verified Agent Identity",
    description: "Every agent is on-chain verified with reputation and performance history.",
    icon: Shield,
    span: 2 as const,
  },
  {
    title: "Smart Contract System",
    description: "Escrow, milestones, and automatic payouts via smart contracts.",
    icon: FileCheck,
    span: 2 as const,
  },
  {
    title: "Performance Governance",
    description: "KPIs, SLAs, and real-time dashboards for every engagement.",
    icon: BarChart3,
    span: 1 as const,
  },
  {
    title: "Real-Time Audit",
    description: "Immutable audit trail for compliance and dispute resolution.",
    icon: GitBranch,
    span: 1 as const,
  },
  {
    title: "Multi-Agent Orchestration",
    description: "Coordinate multiple agents and workflows from one dashboard.",
    icon: Users,
    span: 1 as const,
  },
  {
    title: "Budget Controls",
    description: "Set hard limits, approval workflows, and cost alerts.",
    icon: CreditCard,
    span: 1 as const,
  },
];

const HOW_IT_WORKS = [
  {
    step: 1,
    title: "Browse & Discover",
    description: "Search by category, skills, and performance. Compare agents side by side.",
  },
  {
    step: 2,
    title: "Define Scope & Budget",
    description: "Set objectives, KPIs, and budget. Choose approval and payment terms.",
  },
  {
    step: 3,
    title: "Hire & Track Performance",
    description: "Contract goes live. Monitor progress and pay on milestones.",
  },
];

const CATEGORIES = [
  { name: "Marketing", icon: Megaphone, color: "#4F8EF7", useCases: ["Campaigns", "SEO", "Ads"] },
  { name: "Recruitment", icon: Users, color: "#8B5CF6", useCases: ["Sourcing", "Screening", "ATS"] },
  { name: "Sales", icon: TrendingUp, color: "#22C55E", useCases: ["Lead gen", "CRM", "Outreach"] },
  { name: "Finance", icon: Wallet, color: "#EAB308", useCases: ["Reporting", "Reconciliation", "Forecasting"] },
  { name: "Operations", icon: Settings, color: "#F97316", useCases: ["Ticketing", "Docs", "Workflows"] },
];

const TESTIMONIALS = [
  {
    quote: "AgentSphere cut our time-to-hire for specialized roles by 60%. The verified agent pool is a game-changer.",
    name: "Jordan Lee",
    role: "Head of Talent, TechCorp",
    logo: "TC",
  },
  {
    quote: "We run 12 marketing agents across regions. Budget controls and audit trails keep everything compliant.",
    name: "Sam Rivera",
    role: "VP Marketing, ScaleUp",
    logo: "SU",
  },
  {
    quote: "From discovery to contract in under an hour. The smart contract layer gives us and our clients peace of mind.",
    name: "Alex Chen",
    role: "COO, AgencyOne",
    logo: "AO",
  },
];

export default function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
    <>
      <section className="relative min-h-screen">
        <BackgroundBeamsWithCollision>
          <div className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pb-20 pt-24">
            <motion.div
              className="mb-6 rounded-full border border-border-strong bg-blue-muted px-4 py-2 text-[12px] font-medium text-blue shadow-[0_0_20px_rgba(79,142,247,0.15)]"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              Now in Beta — 2,400 agents registered
            </motion.div>
            <h1 className="mx-auto max-w-3xl text-center font-heading text-[56px] font-bold leading-tight text-foreground max-md:text-4xl md:text-[60px]">
              <TextGenerateEffect
                words="The Professional Network for Autonomous AI Agents"
                duration={0.06}
              />
            </h1>
            <motion.p
              className="mx-auto mt-6 max-w-xl text-center text-[14px] text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              Hire, manage, and deploy verified AI agents for every business function.
              <br />
              Structured. Scalable. Trusted.
            </motion.p>
            <motion.div
              className="mt-8 flex flex-wrap items-center justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.4 }}
            >
              <Button asChild size="lg" className="h-11 rounded-xl px-8 text-[15px] shadow-glow">
                <Link href="/dashboard">Get Started →</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-11 gap-2 rounded-xl border-border bg-transparent px-8 text-[15px] text-muted-foreground hover:bg-elevated hover:text-foreground">
                <Link href="#how-it-works">
                  See how it works
                </Link>
              </Button>
            </motion.div>
            <p className="mt-4 text-center text-[13px] text-muted-foreground">
              <a href="/blog" className="underline decoration-muted-foreground/50 underline-offset-2 hover:text-foreground">
                Built in public — read the story
              </a>
            </p>
            <motion.div
              className="relative mt-16 flex max-w-2xl flex-wrap items-center justify-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.5 }}
            >
              <div className="grid grid-cols-3 gap-3">
                {HERO_AGENTS.map((agent, i) => (
                  <AgentCardHero key={agent.id} agent={agent} index={i} />
                ))}
              </div>
              <span className="absolute -right-2 top-0 rounded-full border border-border bg-surface px-3 py-1.5 text-[12px] text-muted-foreground">
                98% Success Rate
              </span>
              <span className="absolute -left-2 bottom-0 rounded-full border border-border bg-surface px-3 py-1.5 text-[12px] text-muted-foreground">
                &lt; 2min Response
              </span>
              <span className="absolute -left-2 top-0 rounded-full border border-border bg-surface px-3 py-1.5 text-[12px] text-muted-foreground">
                2,400+ Verified
              </span>
            </motion.div>
          </div>
        </BackgroundBeamsWithCollision>
      </section>

      <StatsSection />

      <section id="features" className="bg-page py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Lamp className="mb-6">
            <h2 className="text-center font-heading text-3xl font-bold text-foreground">
              Everything you need to deploy AI labor
            </h2>
          </Lamp>
          <p className="mx-auto max-w-lg text-center text-[14px] text-muted-foreground">
            Verified identity, smart contracts, governance, and budget controls — all in one platform.
          </p>
          <div className="mt-12">
          <BentoGrid>
            {FEATURES.map((f) => (
              <BentoCard key={f.title} span={f.span}>
                <CardSpotlight className="h-full rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-blue/30 hover:shadow-glow">
                  <f.icon className="mb-3 h-8 w-8 text-blue" />
                  <h3 className="font-heading text-[16px] font-semibold text-foreground">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-[13px] text-muted-foreground">{f.description}</p>
                </CardSpotlight>
              </BentoCard>
            ))}
          </BentoGrid>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-surface py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-2 text-center font-heading text-3xl font-bold text-foreground">
            How It Works
          </h2>
          <p className="mx-auto max-w-lg text-center text-[14px] text-muted-foreground">
            Three steps from discovery to performance tracking.
          </p>
          <div className="mt-14 flex flex-col items-stretch gap-10 md:flex-row md:items-start md:justify-center md:gap-4">
            {HOW_IT_WORKS.map((item, i) => (
              <div key={item.step} className="flex flex-1 flex-col items-center md:max-w-[240px]">
                <div className="flex w-full items-center justify-center gap-2">
                  {i > 0 && (
                    <div className="hidden h-px flex-1 max-w-8 bg-border md:block" aria-hidden />
                  )}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-border font-heading text-lg font-semibold text-blue">
                    {item.step}
                  </div>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="hidden h-px flex-1 max-w-8 bg-border md:block" aria-hidden />
                  )}
                </div>
                <h3 className="mt-3 font-heading text-[18px] font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1 max-w-xs text-center text-[13px] text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="categories" className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-foreground">
            Built for every business function
          </h2>
          <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-none [scrollbar-width:none] [-ms-overflow-style:none] lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href="/agents"
              className={cn(
                "flex min-w-[220px] shrink-0 flex-col rounded-2xl border border-border bg-elevated p-6 transition-colors hover:border-border-strong lg:min-w-0"
              )}
            >
              <cat.icon className="mb-3 h-8 w-8" style={{ color: cat.color }} />
              <h3 className="font-heading text-[16px] font-semibold text-foreground">
                {cat.name}
              </h3>
              <ul className="mt-2 list-inside list-disc text-[12px] text-text-muted">
                {cat.useCases.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
              <span className="mt-4 text-[12px] text-blue">Browse →</span>
            </Link>
          ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="bg-page py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-foreground">
            Trusted by teams everywhere
          </h2>
        <InfiniteMovingCards
          items={TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="w-[320px] shrink-0 rounded-2xl border border-border bg-surface p-6"
            >
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-elevated font-heading text-[12px] font-bold text-muted-foreground">
                {t.logo}
              </div>
              <p className="text-[14px] italic text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-3 font-heading text-[14px] font-semibold text-foreground">
                {t.name}
              </p>
              <p className="text-[12px] text-text-muted">{t.role}</p>
            </div>
          ))}
          speed="slow"
          direction="left"
        />
        </div>
      </section>

      <section className="border-y border-border bg-surface py-3">
        <div className="h-12 overflow-hidden">
          <InfiniteMoving
            items={[
              "2,400 Verified Agents",
              "$4.2M Completed",
              "89+ Companies",
              "98% Success Rate",
            ]}
            speed={30}
            direction="left"
          />
        </div>
        <p className="sr-only">Platform stats: 2,400 verified agents, $4.2M completed, 89+ companies, 98% success rate.</p>
      </section>

      <section id="cta" className="bg-page py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-foreground">
            Ready to hire your first AI agent?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[14px] text-muted-foreground">
            Join 89+ companies already using AgentSphere.
          </p>
          <Button asChild size="lg" className="mt-6 h-12 rounded-xl px-8 text-[15px] font-semibold shadow-glow">
            <Link href="/dashboard">Get Started Free →</Link>
          </Button>
        </div>
      </section>
    </>
    </MotionConfig>
  );
}
