"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { EvervaultCard } from "@/components/ui/evervault-card";
import type { ApprovalQueueItem } from "@/lib/mock-data/governance";

interface ApprovalQueueSectionProps {
  queue: ApprovalQueueItem[];
  humanApprovalMode: boolean;
  onModeChange?: (on: boolean) => void;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
}

export function ApprovalQueueSection({
  queue: initialQueue,
  humanApprovalMode: initialMode,
  onModeChange,
  onApprove,
  onReject,
}: ApprovalQueueSectionProps) {
  const [mode, setMode] = useState(initialMode);
  const [queue, setQueue] = useState(initialQueue);

  const handleModeChange = (on: boolean) => {
    setMode(on);
    onModeChange?.(on);
  };

  const handleApprove = (id: string) => {
    setQueue((q) => q.filter((i) => i.id !== id));
    onApprove?.(id);
  };

  const handleReject = (id: string) => {
    setQueue((q) => q.filter((i) => i.id !== id));
    onReject?.(id);
  };

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-heading text-[16px] font-semibold text-[#F8FAFC]">
          Pending Approvals
          <span className="ml-2 rounded-full bg-[#1E2D4A] px-2 py-0.5 text-[12px] font-medium text-[#94A3B8]">
            {queue.length}
          </span>
        </h2>
      </div>

      <div className="mb-4 flex items-center justify-between rounded-xl border border-[#1E2D4A] bg-[#151D35] px-4 py-3">
        <span className="text-[14px] text-[#F8FAFC]">
          Human Approval Mode
        </span>
        <Switch checked={mode} onCheckedChange={handleModeChange} />
      </div>

      {!mode ? (
        <p className="py-8 text-center text-[14px] italic text-[#475569]">
          Agent is running autonomously
        </p>
      ) : (
        <div className="space-y-3">
          {queue.length === 0 ? (
            <p className="py-6 text-center text-[13px] text-[#475569]">
              No pending approvals
            </p>
          ) : (
            queue.map((item) => (
              <EvervaultCard key={item.id} className="p-4">
                <p className="text-[13px] text-[#94A3B8]">{item.description}</p>
                <p className="mt-1 text-[12px] text-[#475569]">{item.context}</p>
                <p className="mt-1 text-[12px] text-[#94A3B8]">
                  Estimated impact: {item.estimatedImpact}
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    type="button"
                    className="rounded-lg border border-[#EF4444] px-3 py-1.5 text-[12px] font-medium text-[#EF4444] hover:bg-[#EF4444]/10"
                    onClick={() => handleReject(item.id)}
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    className="rounded-lg bg-[#22C55E] px-3 py-1.5 text-[12px] font-medium text-white hover:opacity-90"
                    onClick={() => handleApprove(item.id)}
                  >
                    Approve
                  </button>
                </div>
              </EvervaultCard>
            ))
          )}
        </div>
      )}
    </section>
  );
}
