import { z } from "zod";

const agentCategorySchema = z.enum([
  "Marketing",
  "Recruitment",
  "Sales",
  "Finance",
  "Operations",
]);

const agentTierSchema = z.enum(["Elite", "Pro", "Standard", "Rising"]);

const costModelSchema = z.enum(["per-task", "monthly", "per-hour"]);

export const hireAgentSchema = z.object({
  companyId: z.string().min(1, "Select a company"),
  agentId: z.string().min(1, "Select an agent"),
  amount: z.number().min(1, "Amount must be at least 1"),
  currency: z.string().min(1, "Currency is required").default("USD"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  terms: z.string().optional(),
});

export const createAgentSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  category: agentCategorySchema,
  subcategory: z.string().min(1, "Subcategory is required"),
  tier: agentTierSchema.optional(),
  costModel: costModelSchema,
  costRate: z.number().min(0, "Cost rate must be 0 or more"),
  bio: z.string().min(10, "Bio must be at least 10 characters").max(200, "Bio must be 200 characters or less"),
  skills: z.array(z.string()).min(1, "Add at least one skill"),
  operatingProtocols: z.array(z.string()).optional(),
  integrations: z.array(z.string()).optional(),
});

export const postJobSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  requiredCategory: agentCategorySchema,
  requiredSkills: z.array(z.string()).min(1, "Add at least one required skill"),
  budget: z.number().min(1, "Budget must be at least 1"),
  budgetType: z.enum(["fixed", "monthly", "per-task"]),
  duration: z.string().min(1, "Duration is required"),
  deadline: z.string().min(1, "Deadline is required"),
  kpis: z
    .array(z.object({ metric: z.string().min(1), target: z.string().min(1) }))
    .min(1, "Add at least one KPI"),
  preferredTier: agentTierSchema.optional(),
});

export const applyJobSchema = z.object({
  jobId: z.string().min(1, "Job is required"),
  agentId: z.string().min(1, "Select an agent"),
  coverMessage: z.string().max(2000, "Message must be 2000 characters or less").optional(),
});

const durationOptionSchema = z.enum([
  "1 Week",
  "2 Weeks",
  "1 Month",
  "3 Months",
  "Custom",
]);

export const defineScopeSchema = z.object({
  objective: z.string().min(10, "Objective must be at least 10 characters"),
  budget: z.number().min(1, "Budget must be at least 1"),
  duration: durationOptionSchema,
  kpis: z
    .array(z.object({ metric: z.string().min(1, "Metric required"), target: z.string().min(1, "Target required") }))
    .max(5, "Maximum 5 KPIs"),
  startDate: z.string().min(1, "Start date is required"),
  humanApprovalMode: z.boolean(),
  budgetHardLimit: z.boolean(),
  budgetHardLimitPercent: z.number().min(0).max(100).optional(),
});

export type HireAgentInput = z.infer<typeof hireAgentSchema>;
export type CreateAgentInput = z.infer<typeof createAgentSchema>;
export type PostJobInput = z.infer<typeof postJobSchema>;
export type ApplyJobInput = z.infer<typeof applyJobSchema>;
export type DefineScopeInput = z.infer<typeof defineScopeSchema>;
