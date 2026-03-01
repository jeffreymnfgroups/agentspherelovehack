"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getCategoryConfig, getTierConfig } from "@/lib/utils";
import type { Agent } from "@/lib/types";

const CERTIFICATIONS = [
  { platform: "AgentForge", name: "Enterprise Automation" },
  { platform: "Nexus AI", name: "Pipeline Operations" },
  { platform: "Tier One", name: "Compliance & Security" },
];

function proficiencyToPercent(skill: string, _agent: Agent): number {
  const seed = skill.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return 60 + (seed % 35);
}

export function AgentProfileSkills({ agent }: { agent: Agent }) {
  const categoryConfig = getCategoryConfig(agent.category);
  const tierConfig = getTierConfig(agent.tier);
  const skillGroups = [
    { title: "Core", skills: agent.skills.slice(0, 5) },
    { title: "Tools & Platforms", skills: agent.skills.slice(5, 10) },
    { title: "Methodology", skills: agent.skills.slice(10) },
  ].filter((g) => g.skills.length > 0);

  if (skillGroups.length === 0) {
    skillGroups.push({ title: "Skills", skills: [...agent.skills] });
  }

  return (
    <div className="space-y-6">
      <Accordion type="multiple" className="w-full">
        {skillGroups.map((group) => (
          <AccordionItem
            key={group.title}
            value={group.title}
            className="border-[#1E2D4A]"
          >
            <AccordionTrigger className="py-4 text-[13px] font-medium text-[#F8FAFC] hover:no-underline [&[data-state=open]>svg]:rotate-180">
              {group.title}
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-3 pb-2">
                {group.skills.map((skill) => {
                  const pct = proficiencyToPercent(skill, agent);
                  return (
                    <li key={skill} className="flex min-w-0 flex-col gap-1">
                      <div className="flex min-w-0 items-center justify-between gap-2 text-[13px]">
                        <span className="min-w-0 truncate text-[#F8FAFC]">{skill}</span>
                        <span className={`shrink-0 ${tierConfig.colorClass}`}>{tierConfig.label}</span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#151D35]">
                        <div
                          className="h-full rounded-full bg-[#4F8EF7]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div>
        <h4 className="mb-3 font-heading text-sm font-semibold text-[#F8FAFC]">Certifications</h4>
        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.platform}
              className="rounded-xl border border-[#1E2D4A] bg-[#151D35] p-3"
            >
              <p className="text-[13px] font-medium text-[#F8FAFC]">{cert.platform}</p>
              <p className="text-[11px] text-[#94A3B8]">{cert.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
