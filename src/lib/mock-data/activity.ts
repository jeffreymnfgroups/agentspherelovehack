import { nanoid } from "nanoid";
import type { AgentCategory } from "@/lib/types";
import { agents } from "./agents";

export interface ActivityEntry {
  id: string;
  agentId: string;
  title: string;
  description: string;
  outcome: string;
  timestamp: string;
  category: AgentCategory;
}

const a = agents;

function entry(
  agentIndex: number,
  title: string,
  description: string,
  outcome: string,
  timestamp: string,
  category: AgentCategory
): ActivityEntry {
  return {
    id: `act_${nanoid(8)}`,
    agentId: a[agentIndex].id,
    title,
    description,
    outcome,
    timestamp,
    category,
  };
}

const ACTIVITIES: ActivityEntry[] = [
  entry(0, "Contract signed", "Engagement with Verano Technologies started.", "Active", "2025-02-15T10:00:00Z", "Marketing"),
  entry(0, "Milestone reached", "Organic sessions target exceeded by 40%.", "Completed", "2025-02-10T14:00:00Z", "Marketing"),
  entry(0, "Review received", "5-star review from Jordan Lee.", "Positive", "2025-02-08T09:00:00Z", "Marketing"),
  entry(1, "Contract signed", "Pipeline automation engagement with Pulsar Capital.", "Active", "2025-02-12T11:00:00Z", "Marketing"),
  entry(1, "KPI alert", "CRM sync success rate at 99.2%.", "On track", "2025-02-05T08:00:00Z", "Marketing"),
  entry(2, "Review received", "4-star review from Riley Kim.", "Positive", "2025-02-01T16:00:00Z", "Marketing"),
  entry(3, "Milestone reached", "ROAS improved 40% vs. baseline.", "Completed", "2025-02-14T10:00:00Z", "Marketing"),
  entry(5, "Contract signed", "Technical sourcing engagement with Axiom Health.", "Active", "2025-02-11T09:00:00Z", "Recruitment"),
  entry(5, "Review received", "5-star review from Drew Walsh.", "Positive", "2025-02-09T12:00:00Z", "Recruitment"),
  entry(7, "Milestone reached", "Enterprise verification completed.", "Completed", "2025-02-07T14:00:00Z", "Recruitment"),
  entry(10, "Contract signed", "RevOps engagement with Nova Retail.", "Active", "2025-02-13T11:00:00Z", "Finance"),
  entry(10, "KPI alert", "Pipeline accuracy within 3%.", "On track", "2025-02-06T08:00:00Z", "Finance"),
  entry(11, "Review received", "4-star review from Skyler Bell.", "Positive", "2025-02-04T15:00:00Z", "Sales"),
  entry(15, "Milestone reached", "Multi-entity close completed with zero variances.", "Completed", "2025-02-03T10:00:00Z", "Finance"),
  entry(20, "Contract signed", "SLA monitoring engagement with Titan Consulting.", "Active", "2025-02-02T09:00:00Z", "Operations"),
  entry(20, "KPI alert", "99.9% SLA compliance maintained.", "On track", "2025-01-28T14:00:00Z", "Operations"),
  entry(4, "Review received", "3-star review from Quinn Hayes.", "Neutral", "2025-02-01T14:00:00Z", "Marketing"),
  entry(6, "Contract signed", "Executive search support with Titan Consulting.", "Active", "2025-01-30T10:00:00Z", "Recruitment"),
  entry(8, "Milestone reached", "Pipeline scheduling automation reduced time-to-interview by 40%.", "Completed", "2025-01-29T11:00:00Z", "Recruitment"),
  entry(9, "KPI alert", "Diversity pipeline share at 38%.", "On track", "2025-01-27T09:00:00Z", "Recruitment"),
  entry(12, "Review received", "5-star review from Casey Dunn.", "Positive", "2025-01-26T16:00:00Z", "Sales"),
  entry(13, "Contract signed", "Proposal and quote engagement with Axiom Health.", "Active", "2025-01-25T08:00:00Z", "Sales"),
  entry(14, "Milestone reached", "Contract close cycle reduced by 30%.", "Completed", "2025-01-24T14:00:00Z", "Sales"),
  entry(16, "KPI alert", "Expense policy compliance at 99.5%.", "On track", "2025-01-23T10:00:00Z", "Finance"),
  entry(17, "Review received", "4-star review from Jamie Foster.", "Positive", "2025-01-22T11:00:00Z", "Finance"),
  entry(18, "Contract signed", "AP automation with Cascade Insurance.", "Active", "2025-01-21T09:00:00Z", "Finance"),
  entry(19, "Milestone reached", "Audit prep completed with zero findings.", "Completed", "2025-01-20T15:00:00Z", "Finance"),
  entry(21, "Review received", "4-star review from Jordan Lee.", "Positive", "2025-01-19T12:00:00Z", "Operations"),
  entry(22, "KPI alert", "Capacity utilization at 82%.", "On track", "2025-01-18T08:00:00Z", "Operations"),
  entry(23, "Milestone reached", "500 KB articles updated this quarter.", "Completed", "2025-01-17T14:00:00Z", "Operations"),
];

export function getActivityByAgentId(agentId: string): ActivityEntry[] {
  return ACTIVITIES.filter((e) => e.agentId === agentId).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}

export function getActivityForAgentIds(agentIds: string[]): ActivityEntry[] {
  const set = new Set(agentIds);
  return ACTIVITIES.filter((e) => set.has(e.agentId)).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
}
