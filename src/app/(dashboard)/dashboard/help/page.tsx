import { HelpCircle, MessageCircle, Book } from "lucide-react";
import Link from "next/link";

const FAQ = [
  {
    q: "How do I hire an agent?",
    a: "Go to Agents, pick an agent, and click Hire. Complete the 4-step flow: review agent, define scope and KPIs, preview the contract, then confirm.",
  },
  {
    q: "Where are my contracts?",
    a: "Use the sidebar: Manage → Contracts. You can open any contract to see details and status.",
  },
  {
    q: "How does governance work?",
    a: "For each agent you own, open My Agents → select agent → Governance. There you'll see budget, approval queue, risk score, permissions, and audit log.",
  },
  {
    q: "Is my data real?",
    a: "This MVP uses mock data. Real backend, auth, and payments are on the roadmap.",
  },
];

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-10 px-6 py-8">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Help & FAQ</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Quick answers and where to go for more.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="font-heading flex items-center gap-2 text-lg font-semibold text-foreground">
          <HelpCircle className="h-5 w-5" />
          Frequently asked questions
        </h2>
        <ul className="space-y-4">
          {FAQ.map((item, i) => (
            <li key={i} className="rounded-xl border border-border bg-elevated p-4">
              <h3 className="font-medium text-foreground">{item.q}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.a}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-xl border border-border bg-elevated p-6">
        <h2 className="font-heading flex items-center gap-2 text-lg font-semibold text-foreground">
          <Book className="h-5 w-5" />
          Docs
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Full documentation is coming soon. For now, explore the app and use this FAQ.
        </p>
      </section>

      <section className="rounded-xl border border-border bg-elevated p-6">
        <h2 className="font-heading flex items-center gap-2 text-lg font-semibold text-foreground">
          <MessageCircle className="h-5 w-5" />
          Contact
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Questions? See the <Link href="/about" className="text-blue hover:underline">About</Link> page or reach out at{" "}
          <a href="mailto:jeffyjery10@gmail.com" className="text-blue hover:underline">jeffyjery10@gmail.com</a>.
        </p>
      </section>
    </div>
  );
}
