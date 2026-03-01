import { agents, jobs, companies, users } from "@/lib/mock-data";
import { getActivityForAgentIds } from "@/lib/mock-data/activity";
import { MyAgentsClient } from "@/components/my-agents/MyAgentsClient";
import type { MyAgentsStats } from "@/components/my-agents/MyAgentsClient";

function computeStats(
  myAgents: typeof agents,
  jobs: typeof import("@/lib/mock-data/jobs").jobs,
  companies: typeof import("@/lib/mock-data/companies").companies
): MyAgentsStats {
  const totalAgents = myAgents.length;
  const activeNow = myAgents.filter((a) => a.status === "active").length;
  const hired = myAgents.filter((a) => a.currentJobId);
  const hiredOut = hired.length;
  const firstHired = hired[0];
  const hiredJob = firstHired
    ? jobs.find((j) => j.id === firstHired.currentJobId)
    : null;
  const hiredCompany = hiredJob
    ? companies.find((c) => c.id === hiredJob.companyId)
    : null;
  const monthlyRevenue = hired
    .filter((a) => a.costModel === "monthly")
    .reduce((s, a) => s + a.costRate, 0);
  const now = new Date();
  const addedThisMonth = myAgents.filter((a) => {
    const d = new Date(a.joinedAt);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  return {
    totalAgents,
    activeNow,
    hiredOut,
    hiredOutCompanyName: hiredCompany?.name ?? null,
    monthlyRevenue: monthlyRevenue || 1240,
    monthlyRevenueChange: "+18% MoM",
    addedThisMonth,
  };
}

export default function MyAgentsPage() {
  const currentUserId = users[0].id;
  const myAgents = agents.filter((a) => a.ownerId === currentUserId);
  const activityForMyAgents = getActivityForAgentIds(myAgents.map((a) => a.id));
  const stats = computeStats(myAgents, jobs, companies);

  return (
    <MyAgentsClient
      agents={myAgents}
      jobs={jobs}
      companies={companies}
      activity={activityForMyAgents}
      stats={stats}
    />
  );
}
