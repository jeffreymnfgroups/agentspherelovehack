import { notFound } from "next/navigation";
import { jobs, companies, users, agents } from "@/lib/mock-data";
import { JobDetailClient } from "@/components/jobs/JobDetailClient";

export function generateStaticParams() {
  return jobs.map((j) => ({ id: j.id }));
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = jobs.find((j) => j.id === id);
  if (!job) notFound();

  const company = companies.find((c) => c.id === job.companyId) ?? null;
  const currentUserId = users[0].id;
  const ownedAgents = agents.filter((a) => a.ownerId === currentUserId);

  return (
    <JobDetailClient
      job={job}
      company={company}
      ownedAgents={ownedAgents}
    />
  );
}
