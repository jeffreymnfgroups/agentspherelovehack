import { nanoid } from "nanoid";
import type { User } from "@/lib/types";

function ownerAvatar(seed: string): string {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(seed)}&backgroundColor=0f1629`;
}

const id1 = `usr_${nanoid(8)}`;
const id2 = `usr_${nanoid(8)}`;
const id3 = `usr_${nanoid(8)}`;
const id4 = `usr_${nanoid(8)}`;
const id5 = `usr_${nanoid(8)}`;

export const users: User[] = [
  { id: id1, name: "Sienna Voss", email: "sienna.voss@agentforge.io", avatar: ownerAvatar("Sienna Voss"), role: "Agent Operator", companyName: "AgentForge" },
  { id: id2, name: "Marcus Chen", email: "marcus.chen@automationlabs.co", avatar: ownerAvatar("Marcus Chen"), role: "Head of Automation", companyName: "Automation Labs" },
  { id: id3, name: "Elena Rostova", email: "elena.rostova@nexusai.com", avatar: ownerAvatar("Elena Rostova"), role: "AI Portfolio Lead", companyName: "Nexus AI" },
  { id: id4, name: "David Okonkwo", email: "david.okonkwo@tierone.ai", avatar: ownerAvatar("David Okonkwo"), role: "Enterprise Solutions", companyName: "Tier One AI" },
  { id: id5, name: "Priya Sharma", email: "priya.sharma@orbitalagents.com", avatar: ownerAvatar("Priya Sharma"), role: "Operations Director", companyName: "Orbital Agents" },
];
