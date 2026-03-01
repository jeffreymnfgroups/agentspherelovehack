"use client";

import Link from "next/link";
import { MoreHorizontal } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { Contract, ContractStatus } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<ContractStatus, string> = {
  active: "bg-[#14532D]/30 text-success",
  completed: "bg-[#1E2D4A] text-[#94A3B8]",
  pending: "bg-[#451A03]/30 text-warning",
  disputed: "bg-danger/20 text-danger",
};

interface ContractsListProps {
  contracts: Contract[];
}

export function ContractsList({ contracts }: ContractsListProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-[#1E2D4A] bg-[#0F1629] hover:bg-[#0F1629]">
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Contract
          </TableHead>
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Company · Agent
          </TableHead>
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Status
          </TableHead>
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Period
          </TableHead>
          <TableHead className="h-10 px-3 text-right text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Amount
          </TableHead>
          <TableHead className="h-10 w-12 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {contracts.map((c) => (
          <TableRow
            key={c.id}
            className="min-h-[48px] border-b border-[#1E2D4A] bg-transparent hover:bg-[#151D35]"
          >
            <TableCell className="px-3 py-3">
              <span className="font-mono text-[12px] text-[#475569]">
                {c.id}
              </span>
            </TableCell>
            <TableCell className="px-3 py-3">
              <Link
                href={`/contracts/${c.id}`}
                className="flex flex-col gap-0.5 hover:underline"
              >
                <span className="text-[13px] font-medium text-[#F8FAFC]">
                  {c.companyName}
                </span>
                <span className="text-[12px] text-[#94A3B8]">{c.agentName}</span>
              </Link>
            </TableCell>
            <TableCell className="px-3 py-3">
              <span
                className={cn(
                  "inline-block rounded-full px-2.5 py-1 text-[11px] font-medium capitalize",
                  STATUS_STYLE[c.status]
                )}
              >
                {c.status}
              </span>
            </TableCell>
            <TableCell className="px-3 py-3 text-[13px] text-[#94A3B8]">
              {c.startDate} – {c.endDate}
            </TableCell>
            <TableCell className="px-3 py-3 text-right font-heading text-[14px] font-semibold text-[#F8FAFC]">
              {formatCurrency(c.amount, c.currency)}
            </TableCell>
            <TableCell className="px-3 py-3">
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button
                    type="button"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#151D35] hover:text-[#F8FAFC]"
                  >
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    className="min-w-[160px] rounded-lg border border-[#1E2D4A] bg-[#0F1629] p-1"
                    align="end"
                    sideOffset={4}
                  >
                    <DropdownMenu.Item
                      className="rounded-md px-3 py-2 text-[13px] text-[#F8FAFC] outline-none hover:bg-[#151D35]"
                      onSelect={() => {}}
                      asChild
                    >
                      <Link href={`/contracts/${c.id}`}>View contract</Link>
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
