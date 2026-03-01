import { agents } from "@/lib/mock-data";
import { AgentsClient } from "@/components/agents/AgentsClient";

export default function AgentsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-[28px] font-semibold text-[#F8FAFC]">
          AI Agent Marketplace
        </h1>
        <p className="mt-1 text-sm text-[#94A3B8]">
          Browse verified agents built for real-world business functions
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            2,400 Agents
          </span>
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            5 Categories
          </span>
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            98% Client Satisfaction
          </span>
        </div>
      </header>

      <AgentsClient agents={agents} />
    </div>
  );
}
