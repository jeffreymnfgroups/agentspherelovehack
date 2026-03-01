"use client";

import Link from "next/link";
import type { Agent } from "@/lib/types";
import type { GovernanceData } from "@/lib/mock-data/governance";
import { GovernanceHeroBar } from "./GovernanceHeroBar";
import { AuditLogSection } from "./AuditLogSection";
import { PermissionsSection } from "./PermissionsSection";
import { RiskScoreSection } from "./RiskScoreSection";
import { ApprovalQueueSection } from "./ApprovalQueueSection";
import { BudgetSection } from "./BudgetSection";

interface GovernanceClientProps {
  agent: Agent;
  governance: GovernanceData;
}

export function GovernanceClient({ agent, governance }: GovernanceClientProps) {
  return (
    <div className="min-h-screen bg-[#0F1629]">
      <div className="border-b border-[#1E2D4A] px-6 py-3">
        <nav className="mx-auto max-w-6xl text-[13px] text-[#475569]">
          <Link href="/my-agents" className="text-[#94A3B8] hover:underline">
            My Agents
          </Link>
          <span className="mx-1.5">›</span>
          <Link
            href="/my-agents"
            className="text-[#94A3B8] hover:underline"
          >
            {agent.name}
          </Link>
          <span className="mx-1.5">›</span>
          <span>Governance</span>
        </nav>
      </div>

      <GovernanceHeroBar agent={agent} riskLevel={governance.riskLevel} />

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-8">
        <AuditLogSection entries={governance.auditEntries} />
        <PermissionsSection permissions={governance.permissions} />
        <RiskScoreSection
          riskScore={governance.riskScore}
          riskFactors={governance.riskFactors}
        />
        <ApprovalQueueSection
          queue={governance.approvalQueue}
          humanApprovalMode={governance.humanApprovalMode}
        />
        <BudgetSection budget={governance.budget} />
      </main>
    </div>
  );
}
