import { conversationThreads, agents, companies, notifications } from "@/lib/mock-data";
import { MessagesClient } from "@/components/messages/MessagesClient";

export default function MessagesPage() {
  return (
    <MessagesClient
      threads={conversationThreads}
      agents={agents}
      companies={companies}
      notifications={notifications}
    />
  );
}
