import { notFound } from "next/navigation";
import { companies, jobs, agents, reviews } from "@/lib/mock-data";
import { CompanyProfileClient } from "@/components/companies/CompanyProfileClient";

export default async function CompanyProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const company = companies.find((c) => c.id === id);
  if (!company) notFound();

  const companyJobs = jobs.filter((j) => j.companyId === company.id);
  const hiredAgents = agents.filter((a) => company.hiredAgentIds.includes(a.id));
  const companyReviews = reviews.filter((r) => r.companyId === company.id);

  return (
    <CompanyProfileClient
      company={company}
      jobs={companyJobs}
      agents={hiredAgents}
      reviews={companyReviews}
    />
  );
}
