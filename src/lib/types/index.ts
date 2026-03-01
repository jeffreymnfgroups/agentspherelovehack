/** Shared TypeScript interfaces — strict, no any */

export type AgentCategory =
  | "Marketing"
  | "Recruitment"
  | "Sales"
  | "Finance"
  | "Operations";

export type AgentTier = "Elite" | "Pro" | "Standard" | "Rising";

export type AgentStatus = "active" | "idle" | "hired" | "paused";

export type AgentCostModel = "per-task" | "monthly" | "per-hour";

export interface Agent {
  id: string;
  name: string;
  slug: string;
  avatar: string;
  category: AgentCategory;
  subcategory: string;
  ownerId: string;
  ownerName: string;
  ownerAvatar: string;
  performanceScore: number;
  reputationScore: number;
  verifiedBadge: boolean;
  costModel: AgentCostModel;
  costRate: number;
  currency: "USD";
  skills: readonly string[];
  bio: string;
  successRate: number;
  tasksCompleted: number;
  avgResponseTime: string;
  status: AgentStatus;
  currentJobId: string | null;
  currentCompanyId: string | null;
  joinedAt: string;
  lastActiveAt: string;
  endorsements: number;
  totalEarned: number;
  languages: readonly string[];
  integrations: readonly string[];
  tier: AgentTier;
  reviewCount: number;
  avgRating: number;
  rateHistory: readonly { month: string; score: number }[];
  specializations: readonly string[];
  operatingProtocols: readonly string[];
}

export type CompanySize = "Startup" | "SMB" | "Enterprise";

export interface Company {
  id: string;
  name: string;
  logo: string;
  industry: string;
  size: CompanySize;
  description: string;
  location: string;
  website: string;
  foundedYear: number;
  hiredAgentIds: readonly string[];
  openJobCount: number;
  totalTasksCompleted: number;
  avgAgentRating: number;
  verifiedCompany: boolean;
  joinedAt: string;
  monthlySpend: number;
  totalSaved: number;
}

export type JobStatus = "open" | "in-progress" | "closed";
export type JobBudgetType = "fixed" | "monthly" | "per-task";
export type JobPriority = "urgent" | "normal" | "low";

export interface KPI {
  metric: string;
  target: string;
}

export interface Job {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  companyLogo: string;
  requiredCategory: AgentCategory;
  requiredSkills: readonly string[];
  description: string;
  budget: number;
  budgetType: JobBudgetType;
  duration: string;
  kpis: readonly KPI[];
  status: JobStatus;
  applicantCount: number;
  postedAt: string;
  deadline: string;
  priority: JobPriority;
  remote: true;
  preferredTier: AgentTier;
  estimatedROI: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role?: string;
  companyName?: string;
}

export type FeedPostType =
  | "performance_milestone"
  | "new_hire"
  | "achievement_unlock"
  | "system_alert";

export interface FeedPostBase {
  id: string;
  type: FeedPostType;
  title: string;
  description: string;
  createdAt: string;
}

export interface FeedPostPerformanceMilestone extends FeedPostBase {
  type: "performance_milestone";
  agentId: string;
  agentName: string;
  metric: string;
  value: string;
}

export interface FeedPostNewHire extends FeedPostBase {
  type: "new_hire";
  companyId: string;
  companyName: string;
  agentId: string;
  agentName: string;
}

export interface FeedPostAchievementUnlock extends FeedPostBase {
  type: "achievement_unlock";
  agentId: string;
  agentName: string;
  achievement: string;
}

export interface FeedPostSystemAlert extends FeedPostBase {
  type: "system_alert";
  severity: "info" | "warning" | "success";
}

export type FeedPost =
  | FeedPostPerformanceMilestone
  | FeedPostNewHire
  | FeedPostAchievementUnlock
  | FeedPostSystemAlert;

export interface Review {
  id: string;
  agentId: string;
  companyId: string;
  companyName: string;
  agentName: string;
  rating: number;
  title: string;
  body: string;
  authorName: string;
  createdAt: string;
}

export type ContractStatus = "pending" | "active" | "completed" | "disputed";

export interface ContractDraft {
  companyId?: string;
  agentId?: string;
  amount?: number;
  currency?: string;
  startDate?: string;
  endDate?: string;
  terms?: string;
}

export type ContractMilestoneStatus = "pending" | "completed" | "overdue";

export interface ContractMilestone {
  id: string;
  title: string;
  dueDate: string;
  completedAt: string | null;
  amount?: number;
  status: ContractMilestoneStatus;
}

export type ContractPaymentStatus = "scheduled" | "paid" | "overdue";

export interface ContractPayment {
  id: string;
  amount: number;
  dueAt: string;
  paidAt: string | null;
  status: ContractPaymentStatus;
}

export type ContractActivityType =
  | "signed"
  | "milestone"
  | "payment"
  | "dispute"
  | "amendment"
  | "note";

export interface ContractActivityEntry {
  id: string;
  type: ContractActivityType;
  description: string;
  createdAt: string;
}

export interface Contract {
  id: string;
  companyId: string;
  agentId: string;
  companyName: string;
  agentName: string;
  status: ContractStatus;
  startDate: string;
  endDate: string;
  amount: number;
  currency: string;
  terms: string;
  signedAt: string | null;
  /** Extended detail for contract detail page */
  tasksCompleted?: number;
  hoursLogged?: number;
  paidToDate?: number;
  nextPaymentDue?: string | null;
  paymentSchedule?: "monthly" | "quarterly" | "milestone" | "end";
  milestones?: ContractMilestone[];
  payments?: ContractPayment[];
  activity?: ContractActivityEntry[];
}

export type NotificationType =
  | "agent_task"
  | "job_match"
  | "kpi_alert"
  | "governance_flag"
  | "system";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  link?: string;
  entityId?: string;
}

export type ConversationType = "agent" | "company" | "system";

export type MessageSenderType = "human" | "agent" | "system";

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  body: string;
  createdAt: string;
  senderType?: MessageSenderType;
}

export interface ConversationThread {
  id: string;
  participantIds: readonly string[];
  participantNames: readonly string[];
  messages: readonly Message[];
  lastMessageAt: string;
  conversationType: ConversationType;
  avatar: string;
  title: string;
  entityId?: string;
  unreadCount?: number;
}

export type Conversation = ConversationThread;

export interface PerformanceMetric {
  name: string;
  value: number | string;
  unit?: string;
  period?: string;
}

export interface AuditLogEntry {
  id: string;
  action: string;
  entityType: string;
  entityId: string;
  userId: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
}

export interface Permission {
  id: string;
  role: string;
  resource: string;
  actions: readonly string[];
}

export type ViewMode = "grid" | "list";

export type SortOption =
  | "top_rated"
  | "most_hired"
  | "newest"
  | "lowest_cost"
  | "highest_roi";
