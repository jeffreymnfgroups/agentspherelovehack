export type RiskLevel = "low" | "medium" | "high";

export type AuditActionType =
  | "API Call"
  | "Decision Made"
  | "Budget Spent"
  | "External Trigger"
  | "Human Override"
  | "Flagged";

export type AuditStatus = "Success" | "Flagged" | "Pending" | "Overridden";

export interface GovernanceAuditEntry {
  id: string;
  timestamp: string;
  actionType: AuditActionType;
  description: string;
  status: AuditStatus;
  payload: Record<string, unknown>;
}

export type PermissionType = "read" | "write" | "restricted";

export interface GovernancePermission {
  id: string;
  name: string;
  type: PermissionType;
  enabled: boolean;
}

export interface RiskFactor {
  id: string;
  name: string;
  contribution: number; // e.g. +12 or -8
  icon?: string;
}

export interface ApprovalQueueItem {
  id: string;
  description: string;
  context: string;
  estimatedImpact: string;
}

export interface BudgetBreakdownItem {
  name: string;
  value: number;
  color?: string;
}

export interface GovernanceBudget {
  used: number;
  cap: number;
  alertThresholdPercent: number;
  breakdown: BudgetBreakdownItem[];
}

export interface GovernanceData {
  riskLevel: RiskLevel;
  riskScore: number;
  auditEntries: GovernanceAuditEntry[];
  permissions: GovernancePermission[];
  riskFactors: RiskFactor[];
  approvalQueue: ApprovalQueueItem[];
  budget: GovernanceBudget;
  humanApprovalMode: boolean;
}

const READ_PERMISSIONS: Omit<GovernancePermission, "enabled">[] = [
  { id: "perm_1", name: "Google Analytics", type: "read" },
  { id: "perm_2", name: "HubSpot CRM", type: "read" },
  { id: "perm_3", name: "Slack", type: "read" },
  { id: "perm_4", name: "Database Query", type: "read" },
];

const WRITE_PERMISSIONS: Omit<GovernancePermission, "enabled">[] = [
  { id: "perm_5", name: "Email Send", type: "write" },
  { id: "perm_6", name: "Google Ads", type: "write" },
  { id: "perm_7", name: "CRM Update", type: "write" },
  { id: "perm_8", name: "Task Create", type: "write" },
];

const RESTRICTED_PERMISSIONS: Omit<GovernancePermission, "enabled">[] = [
  { id: "perm_9", name: "Database Write", type: "restricted" },
  { id: "perm_10", name: "Payment Process", type: "restricted" },
  { id: "perm_11", name: "User Data", type: "restricted" },
];

function makePermissions(): GovernancePermission[] {
  return [
    ...READ_PERMISSIONS.map((p) => ({ ...p, enabled: true })),
    ...WRITE_PERMISSIONS.map((p) => ({ ...p, enabled: p.id === "perm_6" })),
    ...RESTRICTED_PERMISSIONS.map((p) => ({ ...p, enabled: false })),
  ];
}

function makeAuditEntries(agentId: string): GovernanceAuditEntry[] {
  const types: AuditActionType[] = [
    "API Call",
    "Decision Made",
    "Budget Spent",
    "External Trigger",
    "Human Override",
    "Flagged",
  ];
  const statuses: AuditStatus[] = ["Success", "Flagged", "Pending", "Overridden"];
  const entries: GovernanceAuditEntry[] = [];
  const now = new Date();
  for (let i = 0; i < 24; i++) {
    const d = new Date(now.getTime() - i * 3600000);
    const actionType = types[i % types.length];
    const status = statuses[i % statuses.length];
    entries.push({
      id: `audit_${agentId}_${i}`,
      timestamp: d.toISOString(),
      actionType,
      description: `Action ${actionType.toLowerCase().replace(/\s/g, " ")} performed at ${d.toLocaleTimeString()}`,
      status,
      payload: { agentId, actionType, timestamp: d.toISOString(), meta: { step: i } },
    });
  }
  return entries;
}

function makeRiskFactors(): RiskFactor[] {
  return [
    { id: "rf_1", name: "API rate limit compliance", contribution: -8 },
    { id: "rf_2", name: "Unusual spend pattern", contribution: 12 },
    { id: "rf_3", name: "Human override count", contribution: -5 },
    { id: "rf_4", name: "External trigger volume", contribution: 6 },
    { id: "rf_5", name: "Decision consistency", contribution: -10 },
  ];
}

function makeApprovalQueue(): ApprovalQueueItem[] {
  return [
    {
      id: "aq_1",
      description: "Approve budget increase for Q1 campaign",
      context: "Marketing agent requested $500 additional budget",
      estimatedImpact: "High — affects 3 active campaigns",
    },
    {
      id: "aq_2",
      description: "Execute CRM bulk update",
      context: "150 records pending sync to HubSpot",
      estimatedImpact: "Medium — 2–5 min execution",
    },
  ];
}

const cache = new Map<string, GovernanceData>();

export function getGovernanceMock(agentId: string): GovernanceData {
  if (cache.has(agentId)) return cache.get(agentId)!;
  const riskScore = 35 + (agentId.length % 45);
  const riskLevel: RiskLevel =
    riskScore <= 30 ? "low" : riskScore <= 60 ? "medium" : "high";
  const data: GovernanceData = {
    riskLevel,
    riskScore,
    auditEntries: makeAuditEntries(agentId),
    permissions: makePermissions(),
    riskFactors: makeRiskFactors(),
    approvalQueue: makeApprovalQueue(),
    budget: {
      used: 340,
      cap: 1000,
      alertThresholdPercent: 75,
      breakdown: [
        { name: "API calls", value: 120 },
        { name: "Tasks", value: 180 },
        { name: "External tools", value: 40 },
      ],
    },
    humanApprovalMode: true,
  };
  cache.set(agentId, data);
  return data;
}
