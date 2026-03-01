import { nanoid } from "nanoid";
import type {
  Contract,
  ContractStatus,
  ContractMilestone,
  ContractPayment,
  ContractActivityEntry,
} from "@/lib/types";
import { agents } from "./agents";
import { companies } from "./companies";

const a = agents;
const c = companies;

function addMonths(iso: string, months: number): string {
  const d = new Date(iso);
  d.setMonth(d.getMonth() + months);
  return d.toISOString().slice(0, 10);
}

function addDays(iso: string, days: number): string {
  const d = new Date(iso);
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

function buildMilestones(
  startDate: string,
  endDate: string,
  amount: number,
  status: ContractStatus
): ContractMilestone[] {
  const count = status === "completed" ? 4 : status === "active" ? 3 : 2;
  const slice = Math.floor(amount / count);
  const list: ContractMilestone[] = [];
  let due = startDate;
  for (let i = 0; i < count; i++) {
    due = addMonths(startDate, Math.floor((i + 1) * (12 / count)));
    if (due > endDate) due = endDate;
    const completed = status === "completed" || (status === "active" && i < 2);
    list.push({
      id: `ml_${nanoid(6)}`,
      title: `Milestone ${i + 1}: Deliverable phase ${i + 1}`,
      dueDate: due,
      completedAt: completed ? addDays(due, -2) : null,
      amount: slice,
      status: completed ? "completed" : due < new Date().toISOString().slice(0, 10) ? "overdue" : "pending",
    });
  }
  return list;
}

function buildPayments(
  startDate: string,
  amount: number,
  status: ContractStatus,
  signedAt: string | null
): ContractPayment[] {
  const schedule = amount <= 5000 ? 2 : amount <= 20000 ? 4 : 6;
  const slice = Math.floor(amount / schedule);
  const list: ContractPayment[] = [];
  const start = signedAt ? new Date(signedAt) : new Date(startDate);
  for (let i = 0; i < schedule; i++) {
    const d = new Date(start);
    d.setMonth(d.getMonth() + i + 1);
    const dueAt = d.toISOString().slice(0, 10);
    const paid = status === "completed" || (status === "active" && i < 2);
    list.push({
      id: `pay_${nanoid(6)}`,
      amount: i === schedule - 1 ? amount - slice * (schedule - 1) : slice,
      dueAt,
      paidAt: paid ? addDays(dueAt, -1) : null,
      status: paid ? "paid" : dueAt < new Date().toISOString().slice(0, 10) ? "overdue" : "scheduled",
    });
  }
  return list;
}

function buildActivity(
  status: ContractStatus,
  signedAt: string | null,
  companyName: string,
  agentName: string
): ContractActivityEntry[] {
  const entries: ContractActivityEntry[] = [];
  if (signedAt) {
    entries.push({
      id: `act_${nanoid(6)}`,
      type: "signed",
      description: `Contract signed by ${companyName} and agent ${agentName}.`,
      createdAt: signedAt,
    });
  }
  entries.push({
    id: `act_${nanoid(6)}`,
    type: "note",
    description: "SOW and performance KPIs agreed. Payment terms: monthly in arrears.",
    createdAt: signedAt ? addDays(signedAt, 1) : addDays(new Date().toISOString(), -7),
  });
  if (status === "active" || status === "completed") {
    entries.push({
      id: `act_${nanoid(6)}`,
      type: "milestone",
      description: "Milestone 1 completed. First deliverable accepted.",
      createdAt: addDays(new Date().toISOString(), -45),
    });
    entries.push({
      id: `act_${nanoid(6)}`,
      type: "payment",
      description: "First invoice paid. Amount: 25% of contract value.",
      createdAt: addDays(new Date().toISOString(), -38),
    });
  }
  if (status === "completed") {
    entries.push({
      id: `act_${nanoid(6)}`,
      type: "milestone",
      description: "Final milestone completed. Contract closed successfully.",
      createdAt: addDays(new Date().toISOString(), -5),
    });
  }
  if (status === "disputed") {
    entries.push({
      id: `act_${nanoid(6)}`,
      type: "dispute",
      description: "Dispute opened: scope variance on Phase 2 deliverables.",
      createdAt: addDays(new Date().toISOString(), -12),
    });
  }
  return entries.sort(
    (x, y) => new Date(y.createdAt).getTime() - new Date(x.createdAt).getTime()
  );
}

function contract(
  idSuffix: string,
  companyIndex: number,
  agentIndex: number,
  status: ContractStatus,
  startDate: string,
  endDate: string,
  amount: number,
  signedAt: string | null
): Contract {
  const base = {
    id: `con_${idSuffix}`,
    companyId: c[companyIndex].id,
    agentId: a[agentIndex].id,
    companyName: c[companyIndex].name,
    agentName: a[agentIndex].name,
    status,
    startDate,
    endDate,
    amount,
    currency: "USD" as const,
    terms:
      "Standard AgentSphere MSA; performance KPIs and payment terms as per SOW. Escrow released on milestone acceptance. Dispute resolution via platform arbitration.",
    signedAt,
  };
  const milestones = buildMilestones(startDate, endDate, amount, status);
  const payments = buildPayments(startDate, amount, status, signedAt);
  const activity = buildActivity(
    status,
    signedAt,
    c[companyIndex].name,
    a[agentIndex].name
  );
  const tasksCompleted = status === "completed" ? 120 + Math.floor(amount / 100) : status === "active" ? 40 + Math.floor(amount / 200) : status === "pending" ? 0 : 28;
  const hoursLogged = status === "completed" ? 180 + Math.floor(amount / 80) : status === "active" ? 60 + Math.floor(amount / 150) : status === "pending" ? 0 : 42;
  const paidToDate =
    status === "completed"
      ? amount
      : status === "active"
        ? payments.filter((p) => p.status === "paid").reduce((s, p) => s + p.amount, 0)
        : status === "pending"
          ? 0
          : Math.floor(amount * 0.4);
  const nextPayment =
    status === "active" || status === "pending"
      ? payments.find((p) => p.status !== "paid")
      : null;

  return {
    ...base,
    paymentSchedule: amount <= 5000 ? "milestone" : "monthly",
    tasksCompleted,
    hoursLogged,
    paidToDate,
    nextPaymentDue: nextPayment?.dueAt ?? null,
    milestones,
    payments,
    activity,
  };
}

export const contracts: Contract[] = [
  contract("1", 0, 0, "active", "2024-09-01", "2025-08-31", 14400, "2024-08-28T10:00:00Z"),
  contract("2", 1, 15, "active", "2024-11-01", "2025-04-30", 9600, "2024-10-30T14:00:00Z"),
  contract("3", 2, 5, "active", "2024-06-01", "2025-05-31", 74400, "2024-05-28T09:00:00Z"),
  contract("4", 3, 20, "active", "2024-12-01", "2025-02-28", 3900, "2024-11-29T11:00:00Z"),
  contract("5", 5, 20, "completed", "2024-03-01", "2024-08-31", 7800, "2024-02-27T16:00:00Z"),
  contract("6", 6, 16, "completed", "2024-07-01", "2024-12-31", 22800, "2024-06-28T10:00:00Z"),
  contract("7", 9, 10, "pending", "2025-03-01", "2026-02-28", 16800, null),
  contract("8", 8, 1, "pending", "2025-02-20", "2025-05-19", 3600, null),
  contract("9", 4, 2, "disputed", "2024-08-01", "2025-01-31", 5400, "2024-07-28T10:00:00Z"),
  contract("10", 0, 3, "active", "2024-10-01", "2025-03-31", 13500, "2024-09-28T12:00:00Z"),
  contract("11", 2, 8, "active", "2024-09-15", "2025-06-30", 6600, "2024-09-12T09:00:00Z"),
  contract("12", 7, 21, "pending", "2025-03-01", "2025-08-31", 8400, null),
];
