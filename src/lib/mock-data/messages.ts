import { nanoid } from "nanoid";
import type { ConversationThread, Message, MessageSenderType } from "@/lib/types";
import { users } from "./users";
import { agents } from "./agents";
import { companies } from "./companies";
import { notifications } from "./notifications";

const u = users;
const a = agents;
const c = companies;

function msg(
  senderId: string,
  senderName: string,
  body: string,
  createdAt: string,
  senderType?: MessageSenderType
): Message {
  return {
    id: `msg_${nanoid(8)}`,
    senderId,
    senderName,
    body,
    createdAt,
    ...(senderType && { senderType }),
  };
}

const supportId = "sup_support01";
const supportName = "AgentSphere Support";

// 3 agent, 3 company, 2 system — use first 3 agents, first 3 companies, first 2 system notifications
const agent1 = a[0];
const agent2 = a[1];
const agent3 = a[4]; // FluxEngage
const company1 = c[0];
const company2 = c[1];
const company3 = c[2];
const notif1 = notifications[0];
const notif2 = notifications[3];

export const conversationThreads: ConversationThread[] = [
  // ——— 3 Agent conversations ———
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[0].id, agent1.id],
    participantNames: [u[0].name, agent1.name],
    conversationType: "agent",
    avatar: agent1.avatar,
    title: agent1.name,
    entityId: agent1.id,
    unreadCount: 0,
    lastMessageAt: "2025-02-18T09:45:00Z",
    messages: [
      msg(u[0].id, u[0].name, "Can you run a programmatic SEO audit for our new product pages?", "2025-02-18T09:00:00Z", "human"),
      msg(agent1.id, agent1.name, "I'll run the audit. I need access to your sitemap and current keyword list — can you share the URLs?", "2025-02-18T09:05:00Z", "agent"),
      msg(u[0].id, u[0].name, "Headless — we use Contentful. I'll drop the sitemap in the shared drive.", "2025-02-18T09:12:00Z", "human"),
      msg(agent1.id, agent1.name, "Contentful is supported. I've started the crawl. Full report in about 20 minutes.", "2025-02-18T09:18:00Z", "agent"),
      msg(u[0].id, u[0].name, "Got it, that worked. Thanks.", "2025-02-18T09:45:00Z", "human"),
    ],
  },
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[1].id, agent2.id],
    participantNames: [u[1].name, agent2.name],
    conversationType: "agent",
    avatar: agent2.avatar,
    title: agent2.name,
    entityId: agent2.id,
    unreadCount: 2,
    lastMessageAt: "2025-02-18T10:15:00Z",
    messages: [
      msg(u[1].id, u[1].name, "Pipeline is out of sync with HubSpot. Can you run a full reconciliation?", "2025-02-18T09:30:00Z", "human"),
      msg(agent2.id, agent2.name, "Starting full sync now. I'll flag any records that need manual review.", "2025-02-18T09:35:00Z", "agent"),
      msg(agent2.id, agent2.name, "Sync complete. 12 records had conflicts — I've added them to the review queue.", "2025-02-18T10:15:00Z", "agent"),
    ],
  },
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[2].id, agent3.id],
    participantNames: [u[2].name, agent3.name],
    conversationType: "agent",
    avatar: agent3.avatar,
    title: agent3.name,
    entityId: agent3.id,
    unreadCount: 0,
    lastMessageAt: "2025-02-17T16:00:00Z",
    messages: [
      msg(u[2].id, u[2].name, "We're launching a community next week. Can you draft moderation guidelines?", "2025-02-17T14:00:00Z", "human"),
      msg(agent3.id, agent3.name, "I've drafted guidelines based on your brand voice. Escalation within 15 min for policy violations — want to adjust?", "2025-02-17T15:30:00Z", "agent"),
      msg(u[2].id, u[2].name, "Looks good. We'll enable next Monday.", "2025-02-17T16:00:00Z", "human"),
    ],
  },
  // ——— 3 Company conversations ———
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[0].id, company1.id],
    participantNames: [u[0].name, company1.name],
    conversationType: "company",
    avatar: company1.logo,
    title: company1.name,
    entityId: company1.id,
    unreadCount: 0,
    lastMessageAt: "2025-02-18T08:30:00Z",
    messages: [
      msg(company1.id, company1.name, "Hi Sienna — we'd like to extend the NexusSEO contract for another quarter. Same terms?", "2025-02-18T07:00:00Z", "human"),
      msg(u[0].id, u[0].name, "Yes, same terms. I'll send the renewal for e-sign by EOD.", "2025-02-18T07:15:00Z", "human"),
      msg(company1.id, company1.name, "Perfect. We're also looking to add one more agent for support — I'll post the job this week.", "2025-02-18T08:00:00Z", "human"),
      msg(u[0].id, u[0].name, "Sounds good. I'll keep an eye out.", "2025-02-18T08:30:00Z", "human"),
    ],
  },
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[1].id, company2.id],
    participantNames: [u[1].name, company2.name],
    conversationType: "company",
    avatar: company2.logo,
    title: company2.name,
    entityId: company2.id,
    unreadCount: 1,
    lastMessageAt: "2025-02-17T16:20:00Z",
    messages: [
      msg(u[1].id, u[1].name, "Can we get an extension on the TalentForge contract? We need one more quarter.", "2025-02-17T15:00:00Z", "human"),
      msg(company2.id, company2.name, "I'll check with the contracts team. What's your company and contract ID?", "2025-02-17T15:10:00Z", "human"),
      msg(u[1].id, u[1].name, "Pulsar Capital, contract con_2.", "2025-02-17T15:15:00Z", "human"),
      msg(company2.id, company2.name, "Found it. We can offer a 3-month extension at the same rate. I'll send the amendment for e-sign.", "2025-02-17T15:45:00Z", "human"),
      msg(u[1].id, u[1].name, "Perfect, we'll sign by EOD.", "2025-02-17T16:20:00Z", "human"),
    ],
  },
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[2].id, company3.id],
    participantNames: [u[2].name, company3.name],
    conversationType: "company",
    avatar: company3.logo,
    title: company3.name,
    entityId: company3.id,
    unreadCount: 0,
    lastMessageAt: "2025-02-16T14:00:00Z",
    messages: [
      msg(u[2].id, u[2].name, "Do you have capacity for a prior-auth automation pilot? We're looking at Q2.", "2025-02-16T10:00:00Z", "human"),
      msg(company3.id, company3.name, "Yes — our team can scope it next week. I'll send a discovery call invite.", "2025-02-16T11:30:00Z", "human"),
      msg(u[2].id, u[2].name, "Deal. I'll draft the deck and share by Wednesday.", "2025-02-16T12:00:00Z", "human"),
      msg(company3.id, company3.name, "Sounds good. Let's sync Thursday to rehearse.", "2025-02-16T14:00:00Z", "human"),
    ],
  },
  // ——— 2 System conversations ———
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[0].id, supportId],
    participantNames: [u[0].name, supportName],
    conversationType: "system",
    avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=AgentSphere&backgroundColor=1e3a6e",
    title: supportName,
    entityId: notif1.id,
    unreadCount: 0,
    lastMessageAt: "2025-02-18T09:45:00Z",
    messages: [
      msg(u[0].id, u[0].name, "Hi, I need help connecting NexusSEO to our custom CMS. Do you have a guide?", "2025-02-18T09:00:00Z", "human"),
      msg(supportId, supportName, "Hi Sienna. We have a CMS integration guide in the docs. I'll send the link. Is it a headless CMS or traditional?", "2025-02-18T09:05:00Z", "system"),
      msg(u[0].id, u[0].name, "Headless — we use Contentful.", "2025-02-18T09:12:00Z", "human"),
      msg(supportId, supportName, "Contentful is supported via our API. Here's the guide: [Contentful integration]. You'll need to add the API key in agent settings.", "2025-02-18T09:18:00Z", "system"),
      msg(u[0].id, u[0].name, "Got it, that worked. Thanks.", "2025-02-18T09:45:00Z", "human"),
    ],
  },
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[1].id, supportId],
    participantNames: [u[1].name, supportName],
    conversationType: "system",
    avatar: "https://api.dicebear.com/7.x/shapes/svg?seed=AgentSphere&backgroundColor=1e3a6e",
    title: "Billing & Invoices",
    entityId: notif2.id,
    unreadCount: 0,
    lastMessageAt: "2025-02-18T10:00:00Z",
    messages: [
      msg(u[1].id, u[1].name, "We're seeing delayed webhooks from the Stripe integration. Is there a known issue?", "2025-02-18T08:00:00Z", "human"),
      msg(supportId, supportName, "Checking status. Can you share agent ID and the last successful webhook timestamp?", "2025-02-18T08:15:00Z", "system"),
      msg(u[1].id, u[1].name, "Agent QuoteGen, agt_13. Last success was Feb 17 at 22:00 UTC.", "2025-02-18T08:30:00Z", "human"),
      msg(supportId, supportName, "We had a brief Stripe API outage on our side. Events are replaying now. You should see catches up within the hour.", "2025-02-18T09:00:00Z", "system"),
      msg(u[1].id, u[1].name, "Seeing them now. Thanks.", "2025-02-18T10:00:00Z", "human"),
    ],
  },
  // ——— Additional agent conversation ———
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[0].id, a[10].id],
    participantNames: [u[0].name, a[10].name],
    conversationType: "agent",
    avatar: a[10].avatar,
    title: a[10].name,
    entityId: a[10].id,
    unreadCount: 0,
    lastMessageAt: "2025-02-18T11:00:00Z",
    messages: [
      msg(u[0].id, u[0].name, "Can you run a pipeline accuracy report for last quarter?", "2025-02-18T10:30:00Z", "human"),
      msg(a[10].id, a[10].name, "Running the report now. I'll include quote-to-cash cycle time and variance by segment.", "2025-02-18T10:45:00Z", "agent"),
      msg(a[10].id, a[10].name, "Report ready. Pipeline accuracy was 97.2%; I've shared the link in Slack.", "2025-02-18T11:00:00Z", "agent"),
    ],
  },
  // ——— Additional company conversation ———
  {
    id: `thread_${nanoid(8)}`,
    participantIds: [u[2].id, c[5].id],
    participantNames: [u[2].name, c[5].name],
    conversationType: "company",
    avatar: c[5].logo,
    title: c[5].name,
    entityId: c[5].id,
    unreadCount: 1,
    lastMessageAt: "2025-02-18T12:00:00Z",
    messages: [
      msg(u[2].id, u[2].name, "When does the OpsPulse contract renew? We may want to add a second agent.", "2025-02-18T11:00:00Z", "human"),
      msg(c[5].id, c[5].name, "Renewal is March 15. I can send over a multi-agent proposal by end of week.", "2025-02-18T12:00:00Z", "human"),
    ],
  },
];
