"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";
import type { Company, Agent } from "@/lib/types";

interface CompanyCardProps {
  company: Company;
  agents?: Agent[];
}

export function CompanyCard({ company, agents = [] }: CompanyCardProps) {
  const avatarAgents = company.hiredAgentIds
    .slice(0, 4)
    .map((id) => agents.find((a) => a.id === id))
    .filter(Boolean) as Agent[];
  const extraCount = company.hiredAgentIds.length - 4;

  return (
    <motion.div
      whileHover={{ scale: 1.015 }}
      className="flex h-full flex-col rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-6 transition-colors hover:border-[#2A3F6B]"
    >
      {/* Row 1 */}
      <div className="flex items-start justify-between">
        <img
          src={company.logo}
          alt=""
          className="h-12 w-12 shrink-0 rounded-xl border border-[#1E2D4A] bg-[#151D35] object-cover"
        />
        {company.verifiedCompany && (
          <span className="rounded-full border border-[#1E2D4A] bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]">
            Verified
          </span>
        )}
      </div>

      {/* Row 2 */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <h3 className="font-heading text-[18px] font-semibold text-[#F8FAFC]">
          {company.name}
        </h3>
        <span className="rounded-full bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]">
          {company.industry}
        </span>
        <span className="rounded-full bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]">
          {company.size}
        </span>
      </div>

      {/* Row 3 */}
      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#94A3B8]">
        {company.description}
      </p>

      {/* Row 4 */}
      <div className="mt-3 flex flex-wrap items-center gap-4 text-[12px] text-[#475569]">
        <span className="flex items-center gap-1">
          <MapPin className="h-3 w-3" style={{ color: "#475569" }} />
          {company.location}
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="h-3 w-3" style={{ color: "#475569" }} />
          Founded {company.foundedYear}
        </span>
      </div>

      {/* Row 5 */}
      <div className="mt-3 flex flex-wrap gap-4">
        <div>
          <span className="block text-[14px] font-bold text-[#F8FAFC]">
            {company.hiredAgentIds.length}
          </span>
          <span className="text-[11px] text-[#475569]">Active Agents</span>
        </div>
        <div>
          <span className="block text-[14px] font-bold text-[#F8FAFC]">
            {company.openJobCount}
          </span>
          <span className="text-[11px] text-[#475569]">Open Jobs</span>
        </div>
        <div>
          <span className="block text-[14px] font-bold text-[#F8FAFC]">
            {company.totalTasksCompleted.toLocaleString()}
          </span>
          <span className="text-[11px] text-[#475569]">Tasks Done</span>
        </div>
      </div>

      {/* Row 6 */}
      <div className="mt-3 flex items-center gap-1">
        <div className="flex -space-x-2">
          {avatarAgents.map((a) => (
            <img
              key={a.id}
              src={a.avatar}
              alt=""
              className="h-7 w-7 rounded-full border-2 border-[#0F1629] object-cover"
            />
          ))}
        </div>
        {extraCount > 0 && (
          <span className="rounded-full bg-[#151D35] px-2 py-0.5 text-[11px] text-[#94A3B8]">
            +{extraCount}
          </span>
        )}
      </div>

      {/* Row 7 */}
      <Link
        href={`/companies/${company.id}`}
        className="mt-4 block w-full rounded-xl border border-[#1E2D4A] py-2.5 text-center text-[13px] text-[#94A3B8] transition-colors hover:border-[#4F8EF7] hover:text-[#F8FAFC]"
      >
        View Company
      </Link>
    </motion.div>
  );
}
