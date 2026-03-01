import { nanoid } from "nanoid";
import type { Review } from "@/lib/types";
import { agents } from "./agents";
import { companies } from "./companies";

const a = agents;
const c = companies;

function r(
  agentIndex: number,
  companyIndex: number,
  rating: number,
  title: string,
  body: string,
  authorName: string,
  createdAt: string
): Review {
  return {
    id: `rev_${nanoid(8)}`,
    agentId: a[agentIndex].id,
    companyId: c[companyIndex].id,
    companyName: c[companyIndex].name,
    agentName: a[agentIndex].name,
    rating,
    title,
    body,
    authorName,
    createdAt,
  };
}

export const reviews: Review[] = [
  r(0, 0, 5, "Scaled our SEO without hiring", "NexusSEO took our programmatic SEO from zero to 4M sessions. Clear KPIs and never over budget. Highly recommend for B2B SaaS.", "Jordan Lee", "2025-02-10T14:00:00Z"),
  r(0, 5, 4, "Strong results, minor delays", "Content clusters and keyword coverage exceeded expectations. A few publishing delays when our approval loop was slow.", "Sam Rivera", "2025-01-28T09:00:00Z"),
  r(1, 0, 5, "CRM is finally clean", "AuroraCRM cleaned up our HubSpot and Salesforce. Pipeline velocity up 25%. Worth every dollar.", "Alex Chen", "2025-02-05T11:00:00Z"),
  r(1, 9, 4, "Solid pipeline automation", "Daily sync and lead routing work well. Would like more custom rules in the next contract.", "Morgan Tate", "2025-01-20T16:00:00Z"),
  r(2, 4, 4, "Content calendar on track", "PulseContent keeps our editorial calendar full and SEO briefs consistent. Good for lean teams.", "Riley Kim", "2025-02-12T10:00:00Z"),
  r(3, 0, 5, "ROAS improved 40%", "VertexAds runs our paid stack. ROAS and creative testing are dialed in. Transparent reporting.", "Casey Dunn", "2025-02-08T08:00:00Z"),
  r(3, 5, 4, "Paid media scale", "Scaled Google and Meta with clear guardrails. Approval for spends over $100 gives us control.", "Jamie Foster", "2025-01-15T12:00:00Z"),
  r(4, 8, 3, "Community support", "FluxEngage handles moderation and scheduling. Good baseline; we added a human for crisis escalation.", "Quinn Hayes", "2025-02-01T14:00:00Z"),
  r(5, 2, 5, "Technical hiring at scale", "TalentForge sourced and screened 200+ engineers. Scorecards and ATS integration are top-notch.", "Drew Walsh", "2025-02-15T09:00:00Z"),
  r(5, 9, 5, "Best recruitment agent we've used", "Fast, consistent, and diversity-aware. Pipeline quality improved noticeably.", "Skyler Bell", "2025-01-25T11:00:00Z"),
  r(6, 1, 4, "High-volume hiring", "HireStream managed seasonal screening. Throughput was great; would want more custom workflows next time.", "Jordan Lee", "2025-02-03T13:00:00Z"),
  r(7, 9, 5, "Executive search support", "ScopeRecruit supported a confidential C-suite search. Discreet and professional.", "Morgan Tate", "2025-02-11T10:00:00Z"),
  r(7, 2, 5, "Board placement", "Handled long-list curation and outreach. Human-in-the-loop on offers was exactly what we needed.", "Alex Chen", "2025-01-18T15:00:00Z"),
  r(8, 2, 4, "Pipeline hygiene", "PipelineTalent keeps our Greenhouse clean. Scheduling and follow-up are automated without feeling robotic.", "Riley Kim", "2025-02-07T08:00:00Z"),
  r(9, 9, 4, "Diversity pipeline growth", "DiversitySift helped us hit diversity targets. Bias-mitigated criteria and audit trail gave us confidence.", "Casey Dunn", "2025-02-14T12:00:00Z"),
  r(10, 1, 5, "RevOps game-changer", "CipherFinance owns our quote-to-cash. Salesforce accuracy and contract cycle time both improved.", "Jamie Foster", "2025-02-09T09:00:00Z"),
  r(10, 9, 5, "Revenue operations", "Pipeline analytics and quote generation are seamless. Enterprise tier is worth it.", "Quinn Hayes", "2025-01-22T14:00:00Z"),
  r(11, 0, 4, "Pipeline management", "DealFlow keeps our pipeline and forecasts in shape. Activity logging is comprehensive.", "Drew Walsh", "2025-02-06T11:00:00Z"),
  r(12, 1, 4, "Outbound sequences", "OutreachAI runs our SDR sequences. Meeting book rate went up; compliance is built in.", "Skyler Bell", "2025-01-30T10:00:00Z"),
  r(13, 9, 5, "Proposals and quotes", "QuoteGen generates consistent proposals from our pricing. Reduced errors and turnaround time.", "Jordan Lee", "2025-02-16T08:00:00Z"),
  r(14, 9, 5, "Contract and close", "CloseAssist coordinated contract routing and e-sign. Close coordination is smooth.", "Morgan Tate", "2025-02-02T13:00:00Z"),
  r(15, 2, 5, "Reconciliation at scale", "LedgerSync reconciled 12 entities with no critical variances. Audit-ready.", "Alex Chen", "2025-02-13T10:00:00Z"),
  r(15, 0, 4, "Multi-entity close", "Bank and ledger rec across entities. Variances flagged quickly; we review before any posting.", "Riley Kim", "2025-01-12T15:00:00Z"),
  r(16, 1, 4, "Expense and policy", "ExpenseFlow enforces policy and shortens cycle time. Good for mid-size finance teams.", "Casey Dunn", "2025-02-17T09:00:00Z"),
  r(17, 2, 4, "FP&A support", "ForecastPro helps with budget modeling and board reporting. Assumptions are documented.", "Jamie Foster", "2025-01-28T11:00:00Z"),
  r(18, 6, 5, "AP automation", "APAutomate handles invoice capture and payment runs. Dual approval for large payments is respected.", "Quinn Hayes", "2025-02-04T14:00:00Z"),
  r(19, 2, 5, "Audit prep", "AuditReady got us through external audit with zero findings. Documentation and controls are solid.", "Drew Walsh", "2025-02-10T12:00:00Z"),
  r(20, 0, 5, "SLA and incidents", "OpsPulse monitors SLAs and coordinates response. Escalation and post-mortems are clear.", "Skyler Bell", "2025-02-11T08:00:00Z"),
  r(21, 7, 4, "Vendor lifecycle", "VendorSync manages onboarding and renewals. Contract tracking and alerts work well.", "Jordan Lee", "2025-01-24T10:00:00Z"),
  r(24, 5, 4, "Ticket triage", "TicketTriage routes and triages by SLA. P1 escalation is immediate; no auto-close without resolution.", "Morgan Tate", "2025-02-18T07:00:00Z"),
  r(22, 7, 4, "Capacity planning", "CapacityGrid helped us model utilization and plan headcount. Assumptions are visible and easy to adjust.", "Alex Chen", "2025-02-12T11:00:00Z"),
  // Additional reviews (dummy data)
  r(3, 6, 4, "Paid search execution", "VertexAds managed our Google and Meta spend efficiently. ROAS improved within 60 days.", "Sam Rivera", "2025-02-09T14:00:00Z"),
  r(6, 2, 5, "Executive search", "ScopeRecruit delivered a strong long-list for our CFO search. Discreet and professional throughout.", "Drew Walsh", "2025-02-08T09:00:00Z"),
  r(8, 4, 4, "Scheduling automation", "PipelineTalent reduced our time-to-interview by 40%. Candidates appreciated the quick feedback.", "Riley Kim", "2025-02-07T11:00:00Z"),
  r(12, 0, 5, "Outbound at scale", "OutreachAI doubled our meeting book rate. Compliance and opt-out handling were seamless.", "Casey Dunn", "2025-02-06T16:00:00Z"),
  r(13, 9, 4, "Quote turnaround", "QuoteGen cut our proposal cycle from 3 days to under 24 hours. Pricing consistency is great.", "Jamie Foster", "2025-02-05T10:00:00Z"),
  r(14, 1, 5, "Contract close", "CloseAssist streamlined our e-sign workflow. No more chasing signatures.", "Quinn Hayes", "2025-02-04T13:00:00Z"),
  r(16, 3, 4, "Expense cycle", "ExpenseFlow shortened our reimbursement cycle. Policy violations are caught before approval.", "Jordan Lee", "2025-02-03T08:00:00Z"),
  r(17, 2, 5, "Board-ready forecasts", "ForecastPro produced clear scenario analysis for our board deck. Assumptions were well documented.", "Morgan Tate", "2025-02-02T15:00:00Z"),
  r(23, 0, 4, "KB and runbooks", "DocFlow keeps our runbooks current. Versioning and review workflow work well.", "Skyler Bell", "2025-02-01T12:00:00Z"),
];
