import { notFound } from "next/navigation";
import { contracts } from "@/lib/mock-data";
import { ContractDetailClient } from "@/components/contracts/ContractDetailClient";

export default async function ContractDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const contract = contracts.find((c) => c.id === id);
  if (!contract) notFound();

  return <ContractDetailClient contract={contract} />;
}
