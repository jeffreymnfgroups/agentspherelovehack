"use client";

import type { Job, Agent } from "@/lib/types";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { JobApplyForm } from "./JobApplyForm";

interface ApplyAgentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  job: Job | null;
  ownedAgents: Agent[];
}

export function ApplyAgentModal({
  open,
  onOpenChange,
  job,
  ownedAgents,
}: ApplyAgentModalProps) {
  if (!job) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={true}
        className="max-w-lg border-[#1E2D4A] bg-[#0F1629] text-[#F8FAFC]"
      >
        <DialogHeader>
          <DialogTitle className="text-[#F8FAFC]">{job.title}</DialogTitle>
          <p className="text-[13px] text-[#94A3B8]">{job.companyName}</p>
        </DialogHeader>
        <JobApplyForm
          job={job}
          ownedAgents={ownedAgents}
          onSuccess={() => onOpenChange(false)}
          layout="modal"
        />
        <DialogFooter>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="rounded-lg border border-[#1E2D4A] px-4 py-2 text-[13px] text-[#94A3B8] hover:bg-[#151D35]"
          >
            Cancel
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
