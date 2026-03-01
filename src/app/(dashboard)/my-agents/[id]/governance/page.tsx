import { notFound } from "next/navigation";
import { agents, users } from "@/lib/mock-data";
import { getGovernanceMock } from "@/lib/mock-data/governance";
import { GovernanceClient } from "@/components/my-agents/governance/GovernanceClient";

export default async function GovernancePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const currentUserId = users[0].id;
  const myAgents = agents.filter((a) => a.ownerId === currentUserId);
  const agent = myAgents.find((a) => a.id === id);
  if (!agent) notFound();

  const governance = getGovernanceMock(agent.id);

  return (
    <GovernanceClient
      agent={agent}
      governance={governance}
    />
  );
}
