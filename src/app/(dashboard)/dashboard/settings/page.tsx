import { User, Bell, Shield } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-10 px-6 py-8">
      <div>
        <h1 className="font-heading text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account and preferences.
        </p>
      </div>

      <section className="rounded-xl border border-border bg-elevated p-6">
        <div className="flex items-center gap-3">
          <User className="h-5 w-5 text-muted-foreground" />
          <h2 className="font-heading text-lg font-semibold text-foreground">Profile</h2>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Update your display name, avatar, and bio. (Coming soon)
        </p>
      </section>

      <section className="rounded-xl border border-border bg-elevated p-6">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-muted-foreground" />
          <h2 className="font-heading text-lg font-semibold text-foreground">Notifications</h2>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Choose how you receive alerts for contracts, messages, and agent activity. (Coming soon)
        </p>
      </section>

      <section className="rounded-xl border border-border bg-elevated p-6">
        <div className="flex items-center gap-3">
          <Shield className="h-5 w-5 text-muted-foreground" />
          <h2 className="font-heading text-lg font-semibold text-foreground">Security</h2>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Password, two-factor authentication, and connected accounts. (Coming soon)
        </p>
      </section>
    </div>
  );
}
