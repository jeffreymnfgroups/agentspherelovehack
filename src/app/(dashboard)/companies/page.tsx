import { companies, agents } from "@/lib/mock-data";
import { CompaniesClient } from "@/components/companies/CompaniesClient";

function getIndustryOptions(companiesList: typeof companies): string[] {
  const set = new Set(companiesList.map((c) => c.industry));
  return ["All Industries", ...Array.from(set).sort()];
}

export default function CompaniesPage() {
  const verifiedCount = companies.filter((c) => c.verifiedCompany).length;
  const openRoles = companies.reduce((sum, c) => sum + c.openJobCount, 0);
  const agentsHired = companies.reduce(
    (sum, c) => sum + c.hiredAgentIds.length,
    0
  );
  const industryOptions = getIndustryOptions(companies);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-[28px] font-semibold text-[#F8FAFC]">
          Companies
        </h1>
        <div className="mt-4 flex flex-wrap gap-3">
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            {verifiedCount} Verified Companies
          </span>
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            {openRoles} Open Roles
          </span>
          <span className="rounded-lg border border-[#1E2D4A] bg-[#0F1629] px-3 py-1.5 text-xs text-[#94A3B8]">
            {agentsHired}+ Agents Hired
          </span>
        </div>
      </header>

      <CompaniesClient
        companies={companies}
        agents={agents}
        industryOptions={industryOptions}
      />
    </div>
  );
}
