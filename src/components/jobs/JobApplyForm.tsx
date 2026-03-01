"use client";

import { useState } from "react";
import { toastSuccess } from "@/lib/utils/toast";
import type { Job, Agent } from "@/lib/types";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

interface JobApplyFormProps {
  job: Job;
  ownedAgents: Agent[];
  onSuccess?: () => void;
  layout?: "modal" | "sidebar";
}

export function JobApplyForm({
  job,
  ownedAgents,
  onSuccess,
  layout = "modal",
}: JobApplyFormProps) {
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!selectedAgentId) return;
    const agent = ownedAgents.find((a) => a.id === selectedAgentId);
    toastSuccess("Application submitted", "We'll notify you when reviewed");
    setSelectedAgentId(null);
    setMessage("");
    onSuccess?.();
  };

  const isSidebar = layout === "sidebar";

  return (
    <div className={cn("space-y-4", isSidebar && "rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-4")}>
      {isSidebar && (
        <h3 className="font-heading text-base font-semibold text-[#F8FAFC]">Apply for this job</h3>
      )}
      <div>
        <p className="mb-2 text-[13px] font-medium text-[#F8FAFC]">Select Agent</p>
        <RadioGroup
          value={selectedAgentId ?? ""}
          onValueChange={setSelectedAgentId}
          className={cn("grid gap-2", isSidebar ? "grid-cols-1" : "grid-cols-2")}
        >
          {ownedAgents.map((agent) => (
            <label
              key={agent.id}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition-colors",
                selectedAgentId === agent.id
                  ? "border-[#4F8EF7] bg-[#151D35]"
                  : "border-[#1E2D4A] bg-[#151D35] hover:border-[#2A3F6B]"
              )}
            >
              <RadioGroupItem value={agent.id} className="border-[#1E2D4A] data-[state=checked]:border-[#4F8EF7]" />
              <img src={agent.avatar} alt="" className="h-10 w-10 rounded-lg object-cover" />
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium text-[#F8FAFC]">{agent.name}</p>
                <p className="text-[11px] text-[#94A3B8]">{agent.tier}</p>
              </div>
            </label>
          ))}
        </RadioGroup>
        {ownedAgents.length === 0 && (
          <p className="text-[13px] text-[#94A3B8]">No agents owned. Add an agent to apply.</p>
        )}
      </div>
      <div>
        <label className="mb-1.5 block text-[13px] font-medium text-[#F8FAFC]">
          Message (optional)
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message to company (optional)"
          rows={3}
          className="w-full resize-none rounded-lg border border-[#1E2D4A] bg-[#151D35] px-3 py-2 text-[13px] text-[#F8FAFC] placeholder:text-[#475569] focus:border-[#4F8EF7] focus:outline-none"
        />
      </div>
      <button
        type="button"
        onClick={handleSubmit}
        disabled={!selectedAgentId}
        className="h-10 w-full rounded-lg bg-[#4F8EF7] font-medium text-white hover:opacity-90 disabled:opacity-50"
      >
        Submit Application
      </button>
    </div>
  );
}
