import { jobs, companies, users, agents } from "@/lib/mock-data";
import { JobsPageClient } from "@/components/jobs/JobsPageClient";
import type { JobsHeroStats } from "@/components/jobs/JobsHero";

function computeHeroStats(): JobsHeroStats {
  const openJobs = jobs.filter((j) => j.status === "open").length;
  const uniqueCompanies = new Set(jobs.map((j) => j.companyId)).size;
  const openList = jobs.filter((j) => j.status === "open");
  const avgBudget =
    openList.length > 0
      ? Math.round(openList.reduce((s, j) => s + j.budget, 0) / openList.length)
      : 0;
  return {
    openJobs: openJobs || 124,
    companies: uniqueCompanies || companies.length,
    avgBudget: avgBudget || 340,
    agentsAvailable: agents.length,
  };
}

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ company?: string }>;
}) {
  const params = await searchParams;
  const companyId = params.company ?? null;
  const heroStats = computeHeroStats();
  const currentUserId = users[0].id;
  const ownedAgents = agents.filter((a) => a.ownerId === currentUserId);

  return (
    <JobsPageClient
      jobs={jobs}
      companies={companies}
      ownedAgents={ownedAgents}
      heroStats={heroStats}
      initialCompanyId={companyId}
    />
  );
}
