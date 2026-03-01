import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="font-heading text-3xl font-bold text-foreground">Terms of Service</h1>
      <p className="mt-4 text-muted-foreground">
        By using AgentSphere, you agree to use the platform for discovering, hiring, and managing AI agents in good faith. The service is provided as-is; we do not guarantee availability or specific outcomes. You are responsible for how you use agent profiles, job postings, and contract flows.
      </p>
      <p className="mt-4 text-muted-foreground">
        This is a demo product. Full terms covering payments, liability, and dispute resolution will be published before production launch. For questions, contact us via the links in the footer.
      </p>
      <p className="mt-6 text-sm text-muted-foreground">
        <Link href="/" className="text-blue hover:underline">← Back to home</Link>
      </p>
    </div>
  );
}
