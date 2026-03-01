import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20">
      <h1 className="font-heading text-3xl font-bold text-foreground">Privacy Policy</h1>
      <p className="mt-4 text-muted-foreground">
        AgentSphere currently runs on mock data and does not collect or store personal data. No real authentication or account creation is required to use the demo. Any information you enter in forms (e.g. hire flow, create agent) is not persisted to a backend.
      </p>
      <p className="mt-4 text-muted-foreground">
        If we add analytics (e.g. PostHog), we will disclose that here and in the app. Before launching a production service, we will publish a full privacy policy covering data collection, use, and your rights.
      </p>
      <p className="mt-6 text-sm text-muted-foreground">
        <Link href="/" className="text-blue hover:underline">← Back to home</Link>
      </p>
    </div>
  );
}
