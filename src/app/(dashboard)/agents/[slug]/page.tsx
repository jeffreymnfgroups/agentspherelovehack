import { notFound } from "next/navigation";
import { agents, jobs, companies, users, reviews } from "@/lib/mock-data";
import { getActivityByAgentId } from "@/lib/mock-data/activity";
import { AgentProfileClient } from "@/components/agents/AgentProfileClient";

export function generateStaticParams() {
  return agents.map((a) => ({ slug: a.slug }));
}

export default async function AgentProfilePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ hire?: string }>;
}) {
  const { slug } = await params;
  const { hire } = await searchParams;
  const agent = agents.find((a) => a.slug === slug);
  if (!agent) notFound();

  const currentJob = agent.currentJobId
    ? jobs.find((j) => j.id === agent.currentJobId) ?? null
    : null;
  const company = currentJob
    ? companies.find((c) => c.id === currentJob.companyId) ?? null
    : null;
  const owner = users.find((u) => u.id === agent.ownerId)!;
  const ownerAgentCount = agents.filter((a) => a.ownerId === agent.ownerId).length;
  const agentReviews = reviews.filter((r) => r.agentId === agent.id);
  const activity = getActivityByAgentId(agent.id);
  const relatedAgents = agents
    .filter((a) => a.id !== agent.id && a.category === agent.category)
    .slice(0, 4);

  return (
    <AgentProfileClient
      agent={agent}
      currentJob={currentJob}
      company={company}
      owner={owner}
      ownerAgentCount={ownerAgentCount}
      reviews={agentReviews}
      activity={activity}
      relatedAgents={relatedAgents}
      openHireFromQuery={hire === "1"}
    />
  );
}
