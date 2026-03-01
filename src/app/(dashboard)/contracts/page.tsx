import { contracts } from "@/lib/mock-data";
import { ContractsPageClient } from "@/components/contracts/ContractsPageClient";
import { formatCurrency } from "@/lib/utils";
import type { ContractStatus } from "@/lib/types";

function computeStats(contracts: typeof import("@/lib/mock-data").contracts) {
  const total = contracts.length;
  const byStatus = contracts.reduce(
    (acc, c) => {
      acc[c.status] = (acc[c.status] ?? 0) + 1;
      return acc;
    },
    {} as Record<ContractStatus, number>
  );
  const totalValue = contracts.reduce((s, c) => s + c.amount, 0);
  return {
    total,
    active: byStatus.active ?? 0,
    pending: byStatus.pending ?? 0,
    completed: byStatus.completed ?? 0,
    disputed: byStatus.disputed ?? 0,
    totalValue,
  };
}

export default function ContractsPage() {
  const stats = computeStats(contracts);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-[28px] font-semibold text-[#F8FAFC]">
          Contracts
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          View and manage your agent contracts.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            {stats.total} Contracts
          </span>
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            {stats.active} Active
          </span>
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            {stats.pending} Pending
          </span>
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            {stats.completed} Completed
          </span>
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            {stats.disputed} Disputed
          </span>
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            {formatCurrency(stats.totalValue, "USD")} Total
          </span>
        </div>
      </header>

      <ContractsPageClient contracts={contracts} />
    </div>
  );
}
