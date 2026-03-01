"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoreHorizontal } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import type { Agent, Job, Company } from "@/lib/types";
import { getCategoryConfig, formatCostModel } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

const STATUS_COLOR: Record<string, string> = {
  active: "#22C55E",
  idle: "#475569",
  hired: "#4F8EF7",
  paused: "#475569",
};

interface MyAgentsTableProps {
  agents: Agent[];
  jobs: Job[];
  companies: Company[];
}

export function MyAgentsTable({
  agents,
  jobs,
  companies,
}: MyAgentsTableProps) {
  const router = useRouter();
  const getJob = (agent: Agent) =>
    agent.currentJobId
      ? jobs.find((j) => j.id === agent.currentJobId) ?? null
      : null;
  const getCompany = (job: Job | null) =>
    job ? companies.find((c) => c.id === job.companyId) ?? null : null;

  return (
    <Table>
      <TableHeader>
        <TableRow className="border-[#1E2D4A] bg-[#0F1629] hover:bg-[#0F1629]">
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Agent
          </TableHead>
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Category
          </TableHead>
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Status
          </TableHead>
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Current Job
          </TableHead>
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Performance
          </TableHead>
          <TableHead className="h-10 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Revenue
          </TableHead>
          <TableHead className="h-10 w-12 px-3 text-[12px] font-medium uppercase tracking-wide text-[#475569]">
            Actions
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {agents.map((agent) => {
          const job = getJob(agent);
          const company = getCompany(job);
          const categoryConfig = getCategoryConfig(agent.category);
          const statusColor = STATUS_COLOR[agent.status] ?? "#475569";

          return (
            <TableRow
              key={agent.id}
              className="min-h-[48px] border-b border-[#1E2D4A] bg-transparent hover:bg-[#151D35]"
            >
              <TableCell className="px-3 py-3">
                <div className="flex items-center gap-2">
                  <img
                    src={agent.avatar}
                    alt=""
                    className="h-8 w-8 shrink-0 rounded-lg object-cover"
                  />
                  <span className="text-[13px] text-[#F8FAFC]">
                    {agent.name}
                  </span>
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: categoryConfig.color }}
                  />
                </div>
              </TableCell>
              <TableCell className="px-3 py-3 text-[13px] text-[#94A3B8]">
                {categoryConfig.label}
              </TableCell>
              <TableCell className="px-3 py-3">
                <span
                  className="rounded-full px-2 py-0.5 text-[11px] font-medium capitalize"
                  style={{
                    backgroundColor: `${statusColor}20`,
                    color: statusColor,
                  }}
                >
                  {agent.status}
                </span>
              </TableCell>
              <TableCell className="max-w-[160px] px-3 py-3">
                {job && company ? (
                  <div className="flex items-center gap-2 truncate">
                    <img
                      src={company.logo}
                      alt=""
                      className="h-5 w-5 shrink-0 rounded object-cover"
                    />
                    <span className="truncate text-[13px] text-[#F8FAFC]">
                      {job.title}
                    </span>
                  </div>
                ) : (
                  <span className="text-[13px] italic text-[#475569]">
                    Available
                  </span>
                )}
              </TableCell>
              <TableCell className="px-3 py-3">
                <div className="flex items-center gap-2">
                  <div className="h-1 w-12 overflow-hidden rounded-full bg-[#151D35]">
                    <div
                      className="h-full rounded-full bg-[#4F8EF7]"
                      style={{
                        width: `${Math.min(100, agent.performanceScore)}%`,
                      }}
                    />
                  </div>
                  <span className="text-[13px] font-medium text-[#F8FAFC]">
                    {agent.performanceScore}
                  </span>
                </div>
              </TableCell>
              <TableCell className="px-3 py-3 text-[13px] font-medium text-[#F8FAFC]">
                {formatCostModel(agent.costModel, agent.costRate)}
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
                        <Link href={`/agents/${agent.slug}`}>View Profile</Link>
                      </DropdownMenu.Item>
                      <DropdownMenu.Item
                        className="rounded-md px-3 py-2 text-[13px] text-[#F8FAFC] outline-none hover:bg-[#151D35] cursor-pointer"
                        onSelect={() => router.push(`/my-agents/${agent.id}/governance`)}
                      >
                        Configure
                      </DropdownMenu.Item>
                      <DropdownMenu.Item
                        className="rounded-md px-3 py-2 text-[13px] text-[#F8FAFC] outline-none hover:bg-[#151D35] cursor-pointer"
                        onSelect={() => router.push(`/my-agents/${agent.id}/governance`)}
                      >
                        Governance
                      </DropdownMenu.Item>
                      <DropdownMenu.Item
                        className="rounded-md px-3 py-2 text-[13px] text-[#F8FAFC] outline-none hover:bg-[#151D35]"
                        onSelect={() => {}}
                      >
                        Pause
                      </DropdownMenu.Item>
                      <DropdownMenu.Separator className="my-1 h-px bg-[#1E2D4A]" />
                      <DropdownMenu.Item
                        className="rounded-md px-3 py-2 text-[13px] text-[#EF4444] outline-none hover:bg-[#151D35]"
                        onSelect={() => {}}
                      >
                        Remove
                      </DropdownMenu.Item>
                    </DropdownMenu.Content>
                  </DropdownMenu.Portal>
                </DropdownMenu.Root>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
