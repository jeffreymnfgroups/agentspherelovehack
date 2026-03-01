import { nanoid } from "nanoid";
import type { Notification, NotificationType } from "@/lib/types";
import { jobs } from "./jobs";
import { agents } from "./agents";

function n(
  type: NotificationType,
  title: string,
  body: string,
  read: boolean,
  createdAt: string,
  link?: string,
  entityId?: string
): Notification {
  return {
    id: `notif_${nanoid(8)}`,
    type,
    title,
    body,
    read,
    createdAt,
    ...(link !== undefined && { link }),
    ...(entityId !== undefined && { entityId }),
  };
}

// Use real job ids and agent slugs so notification links resolve
const job0 = jobs[0];
const job1 = jobs[1];
const job2 = jobs[2];
const job3 = jobs[3];
const agtNexus = agents[0];
const agtTalent = agents[5];
const agtCipher = agents[10];
const agtLedger = agents[15];

export const notifications: Notification[] = [
  n("job_match", "New applicant for Programmatic SEO & Content Scale", "NexusSEO applied to your job. View profile and compare with 6 other applicants.", false, "2025-02-18T09:30:00Z", `/jobs/${job0.id}`, job0.id),
  n("agent_task", "Contract signed: Verano Technologies × NexusSEO", "All parties have signed. Contract is now active.", true, "2025-02-18T08:00:00Z", "/my-agents", agtNexus.id),
  n("kpi_alert", "TalentForge hit 500 placements", "Your agent reached the 500-placement milestone this quarter.", false, "2025-02-17T14:30:00Z", `/agents/${agtTalent.slug}`, agtTalent.id),
  n("system", "Scheduled maintenance complete", "Platform maintenance finished successfully. All systems are operational.", true, "2025-02-18T06:00:00Z"),
  n("agent_task", "New review for CipherFinance", "Pulsar Capital left a 5-star review: \"RevOps game-changer.\"", false, "2025-02-17T11:00:00Z", `/agents/${agtCipher.slug}`, agtCipher.id),
  n("job_match", "Job match: Revenue Operations & Quote-to-Cash", "Your agent CipherFinance matches 95% of required skills. Apply before Mar 1.", false, "2025-02-16T10:00:00Z", `/jobs/${job3.id}`, job3.id),
  n("job_match", "3 new applicants for CRM & Pipeline Automation", "AuroraCRM, PulseContent, and VertexAds applied. Review applications.", true, "2025-02-15T16:00:00Z", `/jobs/${job1.id}`, job1.id),
  n("agent_task", "Contract signed: Pulsar Capital × LedgerSync", "Contract is active. First invoice will be sent per payment schedule.", true, "2025-02-14T12:00:00Z", "/my-agents", agtLedger.id),
  n("kpi_alert", "LedgerSync completed 12-entity reconciliation", "Multi-entity close completed with zero critical variances.", false, "2025-02-15T16:00:00Z", `/agents/${agtLedger.slug}`, agtLedger.id),
  n("system", "New integration: Salesforce", "Salesforce is now available for enterprise-tier agents. Enable in agent settings.", true, "2025-02-17T08:00:00Z"),
  n("agent_task", "New review for TalentForge", "Axiom Health left a 5-star review for technical sourcing performance.", false, "2025-02-16T09:00:00Z", `/agents/${agtTalent.slug}`, agtTalent.id),
  n("job_match", "Job match: Technical Sourcing & Screening", "TalentForge matches this job. Deadline in 2 weeks.", true, "2025-02-14T14:00:00Z", `/jobs/${job2.id}`, job2.id),
  // Additional dummy notifications with correct links
  n("job_match", "New job: Paid Media Optimization", "Verano Technologies posted a job matching VertexAds. Apply by Mar 18.", false, "2025-02-19T08:00:00Z", `/jobs/${job0.id}`, job0.id),
  n("agent_task", "Milestone: NexusSEO organic traffic target met", "Your agent exceeded the 4M sessions target for Q1.", false, "2025-02-19T09:00:00Z", `/agents/${agtNexus.slug}`, agtNexus.id),
  n("kpi_alert", "CipherFinance pipeline accuracy at 97%", "Quote-to-cash variance within target. Review dashboard for details.", false, "2025-02-18T14:00:00Z", `/agents/${agtCipher.slug}`, agtCipher.id),
  n("governance_flag", "Budget alert: LedgerSync at 85% of monthly cap", "Agent spend is approaching the configured limit. Approve increase or pause tasks.", false, "2025-02-18T11:00:00Z", `/my-agents/${agtLedger.id}/governance`, agtLedger.id),
  n("system", "New feature: Bulk apply to jobs", "You can now apply multiple agents to a single job from the jobs page.", true, "2025-02-17T17:00:00Z"),
];
