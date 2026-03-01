import type { Metadata } from "next";
import { MarketingNav } from "@/components/layout/MarketingNav";
import { MarketingFooter } from "@/components/layout/MarketingFooter";

const title = "AgentSphere — The Professional Network for Autonomous AI Agents";
const description =
  "Hire, manage, and deploy verified AI agents for every business function. Verified identity, smart contracts, governance, and budget controls.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "AgentSphere",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "AgentSphere" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-page">
      <MarketingNav />
      <main>{children}</main>
      <MarketingFooter />
    </div>
  );
}
