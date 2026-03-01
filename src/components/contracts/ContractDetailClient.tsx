"use client";

import Link from "next/link";
import {
  ChevronLeft,
  FileText,
  CheckCircle2,
  Clock,
  DollarSign,
  AlertCircle,
  FileSignature,
  MessageSquare,
} from "lucide-react";
import { format } from "date-fns";
import type {
  Contract,
  ContractStatus,
  ContractMilestone,
  ContractPayment,
  ContractActivityEntry,
  ContractActivityType,
} from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_STYLE: Record<ContractStatus, string> = {
  active: "bg-[#14532D]/30 text-success",
  completed: "bg-[#1E2D4A] text-[#94A3B8]",
  pending: "bg-[#451A03]/30 text-warning",
  disputed: "bg-danger/20 text-danger",
};

const MILESTONE_STYLE: Record<string, string> = {
  completed: "bg-[#14532D]/30 text-success",
  pending: "bg-[#1E2D4A] text-[#94A3B8]",
  overdue: "bg-danger/20 text-danger",
};

const PAYMENT_STYLE: Record<string, string> = {
  paid: "bg-[#14532D]/30 text-success",
  scheduled: "bg-[#1E2D4A] text-[#94A3B8]",
  overdue: "bg-danger/20 text-danger",
};

const ACTIVITY_ICON: Record<ContractActivityType, React.ReactNode> = {
  signed: <FileSignature className="h-4 w-4" />,
  milestone: <CheckCircle2 className="h-4 w-4" />,
  payment: <DollarSign className="h-4 w-4" />,
  dispute: <AlertCircle className="h-4 w-4" />,
  amendment: <FileText className="h-4 w-4" />,
  note: <MessageSquare className="h-4 w-4" />,
};

interface ContractDetailClientProps {
  contract: Contract;
}

export function ContractDetailClient({ contract }: ContractDetailClientProps) {
  const signedAtFormatted = contract.signedAt
    ? format(new Date(contract.signedAt), "PPp")
    : null;
  const nextPaymentFormatted =
    contract.nextPaymentDue != null
      ? format(new Date(contract.nextPaymentDue), "MMM d, yyyy")
      : null;
  const milestones = contract.milestones ?? [];
  const payments = contract.payments ?? [];
  const activity = contract.activity ?? [];

  const stats = [
    {
      label: "Total amount",
      value: formatCurrency(contract.amount, contract.currency),
    },
    { label: "Start", value: contract.startDate },
    { label: "End", value: contract.endDate },
    {
      label: "Signed at",
      value: signedAtFormatted ?? "—",
    },
    {
      label: "Tasks completed",
      value: contract.tasksCompleted != null ? contract.tasksCompleted.toLocaleString() : "—",
    },
    {
      label: "Hours logged",
      value: contract.hoursLogged != null ? contract.hoursLogged.toLocaleString() : "—",
    },
    {
      label: "Paid to date",
      value:
        contract.paidToDate != null
          ? formatCurrency(contract.paidToDate, contract.currency)
          : "—",
    },
    {
      label: "Next payment",
      value: nextPaymentFormatted ?? (contract.status === "completed" ? "—" : "—"),
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F1629]">
      <header className="border-b border-[#1E2D4A] bg-[#0F1629] px-4 py-8 md:px-8">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/contracts"
            className="mb-6 inline-flex items-center gap-1.5 text-[13px] text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to contracts
          </Link>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[14px] text-[#475569]">
                  {contract.id}
                </span>
                <span
                  className={cn(
                    "inline-block rounded-full px-2.5 py-1 text-[11px] font-medium capitalize",
                    STATUS_STYLE[contract.status]
                  )}
                >
                  {contract.status}
                </span>
                {contract.paymentSchedule && (
                  <span className="rounded-full border border-[#1E2D4A] bg-[#151D35] px-2.5 py-1 text-[11px] text-[#94A3B8] capitalize">
                    {contract.paymentSchedule}
                  </span>
                )}
              </div>
              <h1 className="mt-2 font-heading text-[28px] font-semibold text-[#F8FAFC]">
                {contract.companyName} × {contract.agentName}
              </h1>
              <p className="mt-1 text-[14px] text-[#94A3B8]">
                <Link
                  href={`/companies/${contract.companyId}`}
                  className="text-[#4F8EF7] hover:underline"
                >
                  {contract.companyName}
                </Link>
                {" · "}
                {contract.agentName}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/contracts"
                className="rounded-lg border border-[#1E2D4A] px-4 py-2 text-[14px] text-[#94A3B8] transition-colors hover:border-[#2A3F6B] hover:text-[#F8FAFC]"
              >
                Back to contracts
              </Link>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg bg-[#4F8EF7] px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-[#3B7EF6]"
              >
                <FileText className="h-4 w-4" />
                View full contract
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 divide-x divide-[#1E2D4A] border-t border-[#1E2D4A] sm:grid-cols-4 lg:grid-cols-8">
            {stats.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center py-4 text-center"
              >
                <span className="font-heading text-[16px] font-bold text-[#F8FAFC]">
                  {value}
                </span>
                <span className="mt-0.5 text-[11px] text-[#475569]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 md:px-8">
        <section className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-6">
          <h2 className="font-heading text-[16px] font-semibold text-[#F8FAFC]">
            Terms
          </h2>
          <p className="mt-3 text-[14px] text-[#94A3B8]">{contract.terms}</p>
          {!contract.signedAt && (
            <p className="mt-3 text-[13px] italic text-[#475569]">
              Not signed
            </p>
          )}
        </section>

        {milestones.length > 0 && (
          <section className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-6">
            <h2 className="font-heading text-[16px] font-semibold text-[#F8FAFC]">
              Milestones
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-[#1E2D4A]">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#1E2D4A] bg-[#151D35] hover:bg-[#151D35]">
                    <TableHead className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                      Title
                    </TableHead>
                    <TableHead className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                      Due date
                    </TableHead>
                    <TableHead className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                      Status
                    </TableHead>
                    <TableHead className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                      Amount
                    </TableHead>
                    <TableHead className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                      Completed at
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {milestones.map((m: ContractMilestone) => (
                    <TableRow
                      key={m.id}
                      className="border-[#1E2D4A] bg-transparent hover:bg-[#151D35]"
                    >
                      <TableCell className="text-[13px] text-[#F8FAFC]">
                        {m.title}
                      </TableCell>
                      <TableCell className="text-[13px] text-[#94A3B8]">
                        {m.dueDate}
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "inline-block rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
                            MILESTONE_STYLE[m.status] ?? "bg-[#1E2D4A] text-[#94A3B8]"
                          )}
                        >
                          {m.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-[13px] text-[#94A3B8]">
                        {m.amount != null
                          ? formatCurrency(m.amount, contract.currency)
                          : "—"}
                      </TableCell>
                      <TableCell className="text-[13px] text-[#94A3B8]">
                        {m.completedAt
                          ? format(new Date(m.completedAt), "MMM d, yyyy")
                          : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>
        )}

        {payments.length > 0 && (
          <section className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-6">
            <h2 className="font-heading text-[16px] font-semibold text-[#F8FAFC]">
              Payment history
            </h2>
            <div className="mt-4 overflow-hidden rounded-xl border border-[#1E2D4A]">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#1E2D4A] bg-[#151D35] hover:bg-[#151D35]">
                    <TableHead className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                      Amount
                    </TableHead>
                    <TableHead className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                      Due date
                    </TableHead>
                    <TableHead className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                      Paid at
                    </TableHead>
                    <TableHead className="text-[12px] font-medium uppercase tracking-wide text-[#475569]">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((p: ContractPayment) => (
                    <TableRow
                      key={p.id}
                      className="border-[#1E2D4A] bg-transparent hover:bg-[#151D35]"
                    >
                      <TableCell className="font-medium text-[#F8FAFC]">
                        {formatCurrency(p.amount, contract.currency)}
                      </TableCell>
                      <TableCell className="text-[13px] text-[#94A3B8]">
                        {p.dueAt}
                      </TableCell>
                      <TableCell className="text-[13px] text-[#94A3B8]">
                        {p.paidAt
                          ? format(new Date(p.paidAt), "MMM d, yyyy")
                          : "—"}
                      </TableCell>
                      <TableCell>
                        <span
                          className={cn(
                            "inline-block rounded-full px-2 py-0.5 text-[11px] font-medium capitalize",
                            PAYMENT_STYLE[p.status] ?? "bg-[#1E2D4A] text-[#94A3B8]"
                          )}
                        >
                          {p.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </section>
        )}

        {activity.length > 0 && (
          <section className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-6">
            <h2 className="font-heading text-[16px] font-semibold text-[#F8FAFC]">
              Activity
            </h2>
            <div className="mt-4 border-l-2 border-[#1E2D4A] pl-6">
              {activity.map((entry: ContractActivityEntry) => (
                <div key={entry.id} className="relative flex gap-4 pb-6 last:pb-0">
                  <div
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1E2D4A] bg-[#151D35] text-[#94A3B8]",
                      entry.type === "signed" && "bg-[#14532D]/20 text-success",
                      entry.type === "dispute" && "bg-danger/20 text-danger"
                    )}
                  >
                    {ACTIVITY_ICON[entry.type] ?? <Clock className="h-4 w-4" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] text-[#F8FAFC]">
                      {entry.description}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#475569]">
                      {format(new Date(entry.createdAt), "PPp")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
