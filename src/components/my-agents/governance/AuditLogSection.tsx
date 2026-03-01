"use client";

import React, { useState, useMemo } from "react";
import { DownloadCloud } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pagination } from "@/components/ui/pagination";
import { EvervaultCard } from "@/components/ui/evervault-card";
import type { GovernanceAuditEntry, AuditActionType, AuditStatus } from "@/lib/mock-data/governance";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const ACTION_CHIP_STYLES: Record<
  AuditActionType,
  { bg: string; text: string }
> = {
  "API Call": { bg: "#1E3A6E", text: "#4F8EF7" },
  "Decision Made": { bg: "#1E3A6E", text: "#4F8EF7" },
  "Budget Spent": { bg: "#451A03", text: "#EAB308" },
  "External Trigger": { bg: "#151D35", text: "#94A3B8" },
  "Human Override": { bg: "#14532D", text: "#22C55E" },
  Flagged: { bg: "#7F1D1D", text: "#EF4444" },
};

const STATUS_CHIP_STYLES: Record<AuditStatus, { bg: string; text: string }> = {
  Success: { bg: "#14532D", text: "#22C55E" },
  Flagged: { bg: "#7F1D1D", text: "#EF4444" },
  Pending: { bg: "#451A03", text: "#EAB308" },
  Overridden: { bg: "#151D35", text: "#94A3B8" },
};

const PAGE_SIZE = 10;
const ACTION_TYPES: AuditActionType[] = [
  "API Call",
  "Decision Made",
  "Budget Spent",
  "External Trigger",
  "Human Override",
  "Flagged",
];
const STATUSES: AuditStatus[] = ["Success", "Flagged", "Pending", "Overridden"];

interface AuditLogSectionProps {
  entries: GovernanceAuditEntry[];
}

export function AuditLogSection({ entries }: AuditLogSectionProps) {
  const [actionTypeFilter, setActionTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [dateFrom, setDateFrom] = useState<Date | undefined>();
  const [dateTo, setDateTo] = useState<Date | undefined>();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return entries.filter((e) => {
      if (actionTypeFilter !== "all" && e.actionType !== actionTypeFilter)
        return false;
      if (statusFilter !== "all" && e.status !== statusFilter) return false;
      const t = new Date(e.timestamp).getTime();
      if (dateFrom && t < dateFrom.getTime()) return false;
      if (dateTo && t > dateTo.getTime()) return false;
      return true;
    });
  }, [entries, actionTypeFilter, statusFilter, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = useMemo(
    () =>
      filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [filtered, page]
  );

  const exportCsv = () => {
    const headers = ["#", "Timestamp", "Action Type", "Description", "Status"];
    const rows = filtered.map((e, i) =>
      [
        i + 1,
        e.timestamp,
        e.actionType,
        e.description,
        e.status,
      ].join(",")
    );
    const blob = new Blob([headers.join(",") + "\n" + rows.join("\n")], {
      type: "text/csv",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "audit-log.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <EvervaultCard className="overflow-hidden">
      <div className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading text-[16px] font-semibold text-[#F8FAFC]">
            Action History
          </h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="gap-2 border-[#1E2D4A] bg-transparent text-[14px] text-[#475569] hover:bg-[#151D35]"
            onClick={exportCsv}
          >
            <DownloadCloud className="h-4 w-4" />
            Export CSV
          </Button>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-3">
          <Select value={actionTypeFilter} onValueChange={setActionTypeFilter}>
            <SelectTrigger className="h-9 w-[160px] border-[#1E2D4A] bg-[#151D35] text-[13px] text-[#F8FAFC]">
              <SelectValue placeholder="Action Type" />
            </SelectTrigger>
            <SelectContent className="border-[#1E2D4A] bg-[#151D35]">
              <SelectItem value="all" className="text-[#94A3B8]">
                All types
              </SelectItem>
              {ACTION_TYPES.map((t) => (
                <SelectItem key={t} value={t} className="text-[#94A3B8]">
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <DatePicker
            value={dateFrom}
            onChange={setDateFrom}
            placeholder="From"
            className="w-[140px]"
          />
          <DatePicker
            value={dateTo}
            onChange={setDateTo}
            placeholder="To"
            className="w-[140px]"
          />
          <div className="flex gap-1">
            {STATUSES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStatusFilter((prev) => (prev === s ? "all" : s))}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors",
                  statusFilter === s
                    ? "bg-[#1E2D4A] text-[#F8FAFC]"
                    : "text-[#475569] hover:bg-[#151D35] hover:text-[#94A3B8]"
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-[#1E2D4A]">
          <Table>
            <TableHeader>
              <TableRow className="border-[#1E2D4A] bg-[#151D35] hover:bg-[#151D35]">
                <TableHead className="h-10 w-10 px-3 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                  #
                </TableHead>
                <TableHead className="px-3 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                  Timestamp
                </TableHead>
                <TableHead className="px-3 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                  Action Type
                </TableHead>
                <TableHead className="max-w-[200px] px-3 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                  Description
                </TableHead>
                <TableHead className="px-3 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                  Status
                </TableHead>
                <TableHead className="w-20 px-3 text-[11px] font-medium uppercase tracking-wide text-[#475569]">
                  Details
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.map((e, i) => {
                const rowNum = (page - 1) * PAGE_SIZE + i + 1;
                const actionStyle = ACTION_CHIP_STYLES[e.actionType];
                const statusStyle = STATUS_CHIP_STYLES[e.status];
                const isExpanded = expandedId === e.id;
                return (
                  <React.Fragment key={e.id}>
                    <TableRow
                      key={e.id}
                      className="min-h-[48px] border-b border-[#1E2D4A] bg-transparent hover:bg-[#151D35]"
                    >
                      <TableCell className="w-10 px-3 py-3 text-[11px] text-[#475569]">
                        {rowNum}
                      </TableCell>
                      <TableCell className="font-mono text-[12px] text-[#94A3B8]">
                        {format(new Date(e.timestamp), "yyyy-MM-dd HH:mm")}
                      </TableCell>
                      <TableCell className="px-3 py-3">
                        <span
                          className="rounded px-1.5 py-0.5 text-[11px] font-medium"
                          style={{
                            backgroundColor: actionStyle.bg,
                            color: actionStyle.text,
                          }}
                        >
                          {e.actionType}
                        </span>
                      </TableCell>
                      <TableCell className="max-w-[200px] truncate px-3 py-3 text-[13px] text-[#94A3B8]">
                        {e.description}
                      </TableCell>
                      <TableCell className="px-3 py-3">
                        <span
                          className="rounded px-1.5 py-0.5 text-[11px] font-medium"
                          style={{
                            backgroundColor: statusStyle.bg,
                            color: statusStyle.text,
                          }}
                        >
                          {e.status}
                        </span>
                      </TableCell>
                      <TableCell className="px-3 py-3">
                        <button
                          type="button"
                          className="text-[12px] text-[#4F8EF7] hover:underline"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : e.id)
                          }
                        >
                          View ›
                        </button>
                      </TableCell>
                    </TableRow>
                    {isExpanded && (
                      <TableRow
                        key={`${e.id}-exp`}
                        className="border-b border-[#1E2D4A] bg-[#151D35] hover:bg-[#151D35]"
                      >
                        <TableCell colSpan={6} className="p-3">
                          <pre className="overflow-x-auto rounded bg-[#0F1629] p-3 font-mono text-[12px] text-[#94A3B8]">
                            {JSON.stringify(e.payload, null, 2)}
                          </pre>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 flex justify-center">
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </div>
    </EvervaultCard>
  );
}
