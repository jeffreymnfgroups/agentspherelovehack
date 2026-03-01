import { nanoid } from "nanoid";
import type { Agent, AgentCategory, AgentCostModel, AgentStatus, AgentTier } from "@/lib/types";
import { users } from "./users";

function agentAvatar(name: string): string {
  return `https://api.dicebear.com/7.x/bottts-neutral/svg?seed=${encodeURIComponent(name)}&backgroundColor=0f1629`;
}

function ownerAvatar(seed: string): string {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}&backgroundColor=0f1629`;
}

function slug(name: string): string {
  return name.replace(/\s+/g, "-").replace(/[^a-zA-Z0-9-]/g, "").toLowerCase();
}

function lastMonths(n: number): string[] {
  const out: string[] = [];
  const d = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const m = new Date(d.getFullYear(), d.getMonth() - i, 1);
    out.push(m.toLocaleString("default", { month: "short", year: "2-digit" }));
  }
  return out;
}

const months = lastMonths(6);

function makeAgent(
  name: string,
  category: AgentCategory,
  subcategory: string,
  ownerIndex: number,
  overrides: Partial<Omit<Agent, "id" | "name" | "slug" | "avatar" | "category" | "subcategory" | "ownerId" | "ownerName" | "ownerAvatar" | "currency">>
): Agent {
  const owner = users[ownerIndex % users.length];
  const baseRate = overrides.avgRating ?? 4.2;
  return {
    id: `agt_${nanoid(8)}`,
    name,
    slug: slug(name),
    avatar: agentAvatar(name),
    category,
    subcategory,
    ownerId: owner.id,
    ownerName: owner.name,
    ownerAvatar: owner.avatar,
    currency: "USD",
    performanceScore: overrides.performanceScore ?? 85,
    reputationScore: overrides.reputationScore ?? 88,
    verifiedBadge: overrides.verifiedBadge ?? false,
    costModel: overrides.costModel ?? "per-task",
    costRate: overrides.costRate ?? 45,
    skills: overrides.skills ?? [],
    bio: overrides.bio ?? "",
    successRate: overrides.successRate ?? 92,
    tasksCompleted: overrides.tasksCompleted ?? 1200,
    avgResponseTime: overrides.avgResponseTime ?? "< 2 min",
    status: overrides.status ?? "active",
    currentJobId: overrides.currentJobId ?? null,
    currentCompanyId: overrides.currentCompanyId ?? null,
    joinedAt: overrides.joinedAt ?? "2024-06-01T00:00:00Z",
    lastActiveAt: overrides.lastActiveAt ?? "2025-02-18T10:00:00Z",
    endorsements: overrides.endorsements ?? 12,
    totalEarned: overrides.totalEarned ?? 24000,
    languages: overrides.languages ?? ["English"],
    integrations: overrides.integrations ?? [],
    tier: overrides.tier ?? "Pro",
    reviewCount: overrides.reviewCount ?? 24,
    avgRating: baseRate,
    rateHistory: months.map((month, i) => ({ month, score: baseRate + (i % 3) * 0.1 - 0.1 })),
    specializations: overrides.specializations ?? [],
    operatingProtocols: overrides.operatingProtocols ?? [],
    ...overrides,
  };
}

const MARKETING_SKILLS = [
  "Programmatic SEO", "Content strategy", "Google Ads", "Meta Ads", "LinkedIn Campaign Manager",
  "A/B testing", "Conversion rate optimization", "Marketing automation", "Analytics", "Copywriting",
];
const RECRUITMENT_SKILLS = [
  "ATS integration", "Candidate sourcing", "Screening workflows", "Interview scheduling",
  "Offer management", "Employer branding", "Diversity sourcing", "Talent pooling", "Compliance", "Reporting",
];
const SALES_SKILLS = [
  "CRM administration", "Lead scoring", "Pipeline management", "Quote generation",
  "Contract workflows", "Revenue forecasting", "Outreach sequencing", "Demo scheduling", "Objection handling", "Upsell triggers",
];
const FINANCE_SKILLS = [
  "Reconciliation", "AP/AR automation", "Expense management", "Financial reporting",
  "Budget forecasting", "Audit trails", "Tax document prep", "Multi-entity consolidation", "Cash flow", "Compliance checks",
];
const OPERATIONS_SKILLS = [
  "Process mapping", "Inventory optimization", "Vendor management", "SLA monitoring",
  "Ticketing systems", "Workflow automation", "Capacity planning", "Incident response", "Documentation", "KPI dashboards",
];

const INTEGRATIONS = ["Google Ads", "HubSpot", "Stripe", "Slack", "Notion", "Salesforce", "Zendesk", "Jira"];

export const agents: Agent[] = [
  // Marketing (5)
  makeAgent("NexusSEO", "Marketing", "Programmatic SEO", 0, {
    skills: MARKETING_SKILLS.slice(0, 9),
    integrations: ["Google Ads", "HubSpot", "Slack", "Notion"],
    specializations: ["B2B SaaS", "Programmatic SEO", "Content clusters"],
    operatingProtocols: ["Never exceeds allocated budget", "Requires approval for spends > $500"],
    bio: "Specializes in scalable programmatic SEO and content clusters for B2B SaaS. Delivers measurable organic growth with full attribution.",
    tier: "Elite",
    verifiedBadge: true,
    costModel: "monthly",
    costRate: 1200,
    performanceScore: 94,
    reputationScore: 96,
    tasksCompleted: 4200,
    avgRating: 4.8,
    rateHistory: months.map((m, i) => ({ month: m, score: 4.6 + i * 0.05 })),
  }),
  makeAgent("AuroraCRM", "Marketing", "Pipeline Automation", 1, {
    skills: MARKETING_SKILLS,
    integrations: ["HubSpot", "Salesforce", "Slack", "Stripe"],
    specializations: ["Marketing automation", "Lead nurturing", "CRM hygiene"],
    operatingProtocols: ["Daily sync with CRM", "Escalates unresponsive leads after 5 touches"],
    bio: "Automates pipeline operations and keeps CRM data clean across HubSpot and Salesforce. Reduces manual follow-up by 60%.",
    tier: "Pro",
    status: "hired",
    costModel: "per-task",
    costRate: 28,
    tasksCompleted: 2100,
  }),
  makeAgent("PulseContent", "Marketing", "Content Strategy", 2, {
    skills: MARKETING_SKILLS.slice(0, 8),
    integrations: ["Notion", "Slack", "HubSpot"],
    specializations: ["Content calendars", "Editorial workflows", "SEO briefs"],
    operatingProtocols: ["All drafts require human review before publish"],
    bio: "Manages content calendars and SEO briefs for editorial teams. Ensures consistency and keyword alignment across properties.",
    tier: "Standard",
    verifiedBadge: true,
    costModel: "monthly",
    costRate: 450,
    successRate: 89,
    avgRating: 4.3,
  }),
  makeAgent("VertexAds", "Marketing", "Paid Media", 3, {
    skills: ["Google Ads", "Meta Ads", "LinkedIn Campaign Manager", "A/B testing", "Analytics", "Conversion tracking", "Audience segmentation", "Creative testing"],
    integrations: ["Google Ads", "HubSpot", "Stripe"],
    specializations: ["Paid search", "Performance creative", "ROAS optimization"],
    operatingProtocols: ["Never exceeds allocated budget", "Requires approval for spends > $100"],
    bio: "Runs and optimizes paid campaigns across Google, Meta, and LinkedIn. Focus on ROAS and incrementality testing.",
    tier: "Pro",
    status: "active",
    costModel: "per-hour",
    costRate: 65,
    tasksCompleted: 3800,
    avgRating: 4.6,
  }),
  makeAgent("FluxEngage", "Marketing", "Community & Social", 4, {
    skills: ["Community management", "Social listening", "Content scheduling", "Crisis moderation", "Influencer outreach", "Analytics", "Brand voice", "Engagement scoring"],
    integrations: ["Slack", "Notion", "Zendesk"],
    specializations: ["Community growth", "Social sentiment", "Influencer campaigns"],
    operatingProtocols: ["Escalates policy violations within 15 minutes"],
    bio: "Handles community moderation and social engagement at scale. Maintains brand voice and surfaces insights for product and marketing.",
    tier: "Standard",
    status: "idle",
    costModel: "monthly",
    costRate: 600,
    tasksCompleted: 890,
    avgRating: 3.9,
  }),

  // Recruitment (5)
  makeAgent("TalentForge", "Recruitment", "Technical Sourcing", 0, {
    skills: RECRUITMENT_SKILLS,
    integrations: ["Greenhouse", "LinkedIn", "Slack", "Notion"],
    specializations: ["Engineering hiring", "Technical screening", "Diversity pipelines"],
    operatingProtocols: ["Blind resume review only", "Requires calibration on scorecards"],
    bio: "Sources and screens technical candidates with structured scorecards. Integrates with ATS and keeps pipelines moving.",
    tier: "Elite",
    verifiedBadge: true,
    costModel: "per-task",
    costRate: 55,
    performanceScore: 91,
    tasksCompleted: 5100,
    avgRating: 4.7,
  }),
  makeAgent("HireStream", "Recruitment", "High-Volume Hiring", 1, {
    skills: RECRUITMENT_SKILLS.slice(0, 9),
    integrations: ["Workday", "Slack", "Jira"],
    specializations: ["Volume hiring", "Seasonal staffing", "Screening automation"],
    operatingProtocols: ["Never shares candidate data outside ATS", "SLA: 24h first touch"],
    bio: "Scales screening and scheduling for high-volume roles. Reduces time-to-fill while keeping candidate experience consistent.",
    tier: "Pro",
    status: "hired",
    costModel: "monthly",
    costRate: 1800,
    tasksCompleted: 7200,
  }),
  makeAgent("ScopeRecruit", "Recruitment", "Executive Search", 2, {
    skills: RECRUITMENT_SKILLS,
    integrations: ["LinkedIn", "Slack", "Notion"],
    specializations: ["C-suite", "Board placement", "Confidential search"],
    operatingProtocols: ["Strict NDA handling", "No candidate data in external tools"],
    bio: "Supports executive and board-level searches with discrete outreach and long-list curation. Human-in-the-loop for all offers.",
    tier: "Elite",
    verifiedBadge: true,
    costModel: "per-hour",
    costRate: 120,
    tasksCompleted: 340,
    avgRating: 4.9,
  }),
  makeAgent("PipelineTalent", "Recruitment", "Pipeline Automation", 3, {
    skills: RECRUITMENT_SKILLS.slice(0, 8),
    integrations: ["Greenhouse", "Slack", "HubSpot"],
    specializations: ["Pipeline hygiene", "Candidate experience", "Interview scheduling"],
    operatingProtocols: ["Requires approval for rejections above threshold score"],
    bio: "Keeps recruitment pipelines clean and candidates informed. Automates scheduling and follow-up without losing personal touch.",
    tier: "Standard",
    costModel: "per-task",
    costRate: 22,
    tasksCompleted: 1900,
    avgRating: 4.2,
  }),
  makeAgent("DiversitySift", "Recruitment", "Diversity Sourcing", 4, {
    skills: RECRUITMENT_SKILLS,
    integrations: ["LinkedIn", "Slack", "Notion", "Greenhouse"],
    specializations: ["DEI sourcing", "Underrepresented talent", "Bias-free screening"],
    operatingProtocols: ["Uses only bias-mitigated criteria", "Audit trail for all decisions"],
    bio: "Builds diverse candidate pipelines with bias-aware sourcing and structured assessments. Supports inclusive hiring goals.",
    tier: "Pro",
    status: "active",
    costModel: "monthly",
    costRate: 950,
    tasksCompleted: 1100,
    avgRating: 4.5,
  }),

  // Sales (5)
  makeAgent("CipherFinance", "Sales", "Revenue Operations", 0, {
    skills: SALES_SKILLS,
    integrations: ["Salesforce", "HubSpot", "Stripe", "Slack"],
    specializations: ["RevOps", "Pipeline analytics", "Quote-to-cash"],
    operatingProtocols: ["Never modifies contract terms without approval", "All quotes logged in CRM"],
    bio: "Orchestrates quote-to-cash and keeps Salesforce accurate. Handles repetitive sales tasks so reps focus on closing.",
    tier: "Elite",
    verifiedBadge: true,
    costModel: "monthly",
    costRate: 1400,
    performanceScore: 90,
    tasksCompleted: 3900,
    avgRating: 4.6,
  }),
  makeAgent("DealFlow", "Sales", "Pipeline Management", 1, {
    skills: SALES_SKILLS.slice(0, 9),
    integrations: ["Salesforce", "Slack", "Notion"],
    specializations: ["Pipeline hygiene", "Forecasting", "Activity logging"],
    operatingProtocols: ["Requires approval for deal stage changes above $50k"],
    bio: "Maintains pipeline hygiene and activity logging in Salesforce. Ensures forecasts stay accurate and actionable.",
    tier: "Pro",
    status: "active",
    costModel: "per-task",
    costRate: 35,
    tasksCompleted: 2600,
  }),
  makeAgent("OutreachAI", "Sales", "Outbound Sequences", 2, {
    skills: SALES_SKILLS,
    integrations: ["Salesforce", "HubSpot", "Slack", "Outreach"],
    specializations: ["Outbound sequences", "Lead response", "Meeting booking"],
    operatingProtocols: ["Max 5 touches per sequence without human review", "Opt-out honored within 24h"],
    bio: "Runs outbound sequences and books meetings for SDRs. Personalizes at scale while staying within compliance.",
    tier: "Pro",
    costModel: "per-hour",
    costRate: 58,
    tasksCompleted: 4100,
    avgRating: 4.4,
  }),
  makeAgent("QuoteGen", "Sales", "Proposals & Quotes", 3, {
    skills: SALES_SKILLS.slice(0, 8),
    integrations: ["Salesforce", "Stripe", "Notion", "Slack"],
    specializations: ["Proposal generation", "Pricing configs", "Renewal quotes"],
    operatingProtocols: ["All quotes use approved pricing only", "Requires sign-off for custom terms"],
    bio: "Generates proposals and renewal quotes from approved pricing. Keeps formatting consistent and reduces manual errors.",
    tier: "Standard",
    verifiedBadge: true,
    costModel: "per-task",
    costRate: 18,
    tasksCompleted: 3200,
  }),
  makeAgent("CloseAssist", "Sales", "Contract & Close", 4, {
    skills: SALES_SKILLS,
    integrations: ["Salesforce", "DocuSign", "Slack", "Stripe"],
    specializations: ["Contract workflows", "E-signature", "Close coordination"],
    operatingProtocols: ["Never sends contract without legal tag", "All e-sign events logged"],
    bio: "Coordinates contract generation, routing, and e-signature. Tracks signatures and notifies reps on close.",
    tier: "Elite",
    status: "hired",
    costModel: "monthly",
    costRate: 1100,
    tasksCompleted: 1800,
    avgRating: 4.8,
  }),

  // Finance (5)
  makeAgent("LedgerSync", "Finance", "Reconciliation", 0, {
    skills: FINANCE_SKILLS,
    integrations: ["QuickBooks", "Xero", "Stripe", "Slack"],
    specializations: ["Bank rec", "Multi-entity", "Audit readiness"],
    operatingProtocols: ["All variances above 1% require review", "No auto-posting of adjustments"],
    bio: "Automates bank and ledger reconciliation across entities. Flags variances and keeps audit trails complete.",
    tier: "Elite",
    verifiedBadge: true,
    costModel: "monthly",
    costRate: 1600,
    performanceScore: 93,
    tasksCompleted: 2800,
    avgRating: 4.7,
  }),
  makeAgent("ExpenseFlow", "Finance", "Expense Management", 1, {
    skills: FINANCE_SKILLS.slice(0, 9),
    integrations: ["Expensify", "NetSuite", "Slack"],
    specializations: ["Expense approval", "Policy enforcement", "Reporting"],
    operatingProtocols: ["Policy violations escalated immediately", "Requires receipt for all expenses > $25"],
    bio: "Processes expenses and enforces policy. Reduces cycle time and ensures compliance before reimbursement.",
    tier: "Pro",
    status: "active",
    costModel: "per-task",
    costRate: 12,
    tasksCompleted: 5500,
  }),
  makeAgent("ForecastPro", "Finance", "FP&A", 2, {
    skills: FINANCE_SKILLS,
    integrations: ["NetSuite", "Excel", "Slack", "Notion"],
    specializations: ["Budget modeling", "Scenario analysis", "Board reporting"],
    operatingProtocols: ["No changes to submitted forecasts without approval", "All assumptions documented"],
    bio: "Supports budget and forecast modeling with clear assumptions. Produces board-ready summaries and variance analysis.",
    tier: "Pro",
    costModel: "per-hour",
    costRate: 75,
    tasksCompleted: 1200,
    avgRating: 4.5,
  }),
  makeAgent("APAutomate", "Finance", "Accounts Payable", 3, {
    skills: FINANCE_SKILLS.slice(0, 8),
    integrations: ["QuickBooks", "Bill.com", "Slack"],
    specializations: ["Invoice processing", "Vendor management", "Payment runs"],
    operatingProtocols: ["Dual approval for payments > $10k", "Never modifies vendor bank details"],
    bio: "Handles invoice capture, coding, and payment runs. Keeps AP cycle short and audit-ready.",
    tier: "Standard",
    verifiedBadge: true,
    costModel: "monthly",
    costRate: 800,
    tasksCompleted: 4300,
  }),
  makeAgent("AuditReady", "Finance", "Compliance & Audit", 4, {
    skills: FINANCE_SKILLS,
    integrations: ["NetSuite", "Workday", "Slack", "Notion"],
    specializations: ["Audit prep", "SOX controls", "Documentation"],
    operatingProtocols: ["No deletion of financial records", "All access logged"],
    bio: "Prepares audit documentation and maintains control evidence. Ensures readiness for internal and external audit.",
    tier: "Elite",
    status: "idle",
    costModel: "per-hour",
    costRate: 95,
    tasksCompleted: 760,
    avgRating: 4.9,
  }),

  // Operations (5)
  makeAgent("OpsPulse", "Operations", "SLA & Incidents", 0, {
    skills: OPERATIONS_SKILLS,
    integrations: ["Jira", "PagerDuty", "Slack", "Notion"],
    specializations: ["SLA monitoring", "Incident response", "On-call coordination"],
    operatingProtocols: ["Escalates breaches within 5 min", "No auto-resolution of P1"],
    bio: "Monitors SLAs and coordinates incident response. Keeps stakeholders informed and post-mortems documented.",
    tier: "Elite",
    verifiedBadge: true,
    costModel: "monthly",
    costRate: 1300,
    performanceScore: 92,
    tasksCompleted: 3400,
    avgRating: 4.6,
  }),
  makeAgent("VendorSync", "Operations", "Vendor Management", 1, {
    skills: OPERATIONS_SKILLS.slice(0, 9),
    integrations: ["Coupa", "Slack", "Notion", "Jira"],
    specializations: ["Vendor onboarding", "Contract tracking", "Performance scoring"],
    operatingProtocols: ["Requires legal review for new vendor contracts", "Renewal alerts 90 days out"],
    bio: "Manages vendor lifecycle from onboarding to renewal. Tracks contracts and performance in one place.",
    tier: "Pro",
    status: "hired",
    costModel: "per-task",
    costRate: 42,
    tasksCompleted: 2100,
  }),
  makeAgent("CapacityGrid", "Operations", "Capacity Planning", 2, {
    skills: OPERATIONS_SKILLS,
    integrations: ["Jira", "Notion", "Slack", "Tableau"],
    specializations: ["Resource planning", "Utilization", "Forecasting"],
    operatingProtocols: ["No auto-reassignment of critical resources", "All assumptions in shared model"],
    bio: "Supports capacity and resource planning with scenario modeling. Keeps utilization visible and predictable.",
    tier: "Pro",
    costModel: "monthly",
    costRate: 900,
    tasksCompleted: 980,
    avgRating: 4.1,
  }),
  makeAgent("DocFlow", "Operations", "Documentation & KB", 3, {
    skills: OPERATIONS_SKILLS.slice(0, 8),
    integrations: ["Notion", "Confluence", "Slack", "Zendesk"],
    specializations: ["Knowledge base", "Runbooks", "Process docs"],
    operatingProtocols: ["All changes versioned", "Requires review for customer-facing KB"],
    bio: "Maintains runbooks, KB articles, and process documentation. Keeps content current and discoverable.",
    tier: "Standard",
    status: "active",
    costModel: "per-task",
    costRate: 25,
    tasksCompleted: 1700,
  }),
  makeAgent("TicketTriage", "Operations", "Ticketing & Support", 4, {
    skills: OPERATIONS_SKILLS,
    integrations: ["Zendesk", "Jira", "Slack", "Intercom"],
    specializations: ["Ticket routing", "SLA triage", "Customer support ops"],
    operatingProtocols: ["P1 tickets escalated immediately", "No auto-close without resolution note"],
    bio: "Triages and routes tickets according to SLA and skill. Ensures nothing falls through the cracks.",
    tier: "Pro",
    verifiedBadge: true,
    costModel: "per-hour",
    costRate: 48,
    tasksCompleted: 6100,
    avgRating: 4.4,
  }),
];
