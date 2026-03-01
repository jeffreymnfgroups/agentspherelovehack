"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { EvervaultCard } from "@/components/ui/evervault-card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type {
  GovernancePermission,
  PermissionType,
} from "@/lib/mock-data/governance";
import { cn } from "@/lib/utils";

const GROUP_LABELS: Record<
  PermissionType,
  { label: string; bg: string; text: string }
> = {
  read: { label: "READ ACCESS", bg: "#14532D", text: "#22C55E" },
  write: { label: "WRITE ACCESS", bg: "#451A03", text: "#EAB308" },
  restricted: { label: "RESTRICTED", bg: "#7F1D1D", text: "#EF4444" },
};

function PermissionCard({
  perm,
  onRequestToggle,
}: {
  perm: GovernancePermission;
  onRequestToggle: (perm: GovernancePermission) => void;
}) {
  const groupStyle = GROUP_LABELS[perm.type];
  const isRestricted = perm.type === "restricted";

  const handleSwitch = () => {
    if (isRestricted) return;
    onRequestToggle(perm);
  };

  return (
    <EvervaultCard className="p-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1E2D4A] text-[#94A3B8]">
            {isRestricted ? (
              <Lock className="h-4 w-4" />
            ) : (
              <span className="text-[10px] font-bold">
                {perm.name.slice(0, 2).toUpperCase()}
              </span>
            )}
          </div>
          <div>
            <p className="text-[13px] font-medium text-[#F8FAFC]">
              {perm.name}
            </p>
            <p className="text-[11px] text-[#475569]">
              {groupStyle.label.replace(" ACCESS", "").toLowerCase()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {isRestricted && (
            <span className="text-[11px] text-[#EF4444]">
              Requires Admin
            </span>
          )}
          <Switch
            checked={perm.enabled}
            onCheckedChange={handleSwitch}
            disabled={isRestricted}
          />
        </div>
      </div>
    </EvervaultCard>
  );
}

interface PermissionsSectionProps {
  permissions: GovernancePermission[];
  onPermissionsChange?: (permissions: GovernancePermission[]) => void;
}

export function PermissionsSection({
  permissions: initialPermissions,
  onPermissionsChange,
}: PermissionsSectionProps) {
  const [permissions, setPermissions] = useState(initialPermissions);
  const [pending, setPending] = useState<GovernancePermission | null>(null);

  const requestToggle = (perm: GovernancePermission) => {
    setPending(perm);
  };

  const confirmToggle = () => {
    if (pending) {
      const next = permissions.map((p) =>
        p.id === pending.id ? { ...p, enabled: !p.enabled } : p
      );
      setPermissions(next);
      onPermissionsChange?.(next);
      setPending(null);
    }
  };

  const read = permissions.filter((p) => p.type === "read");
  const write = permissions.filter((p) => p.type === "write");
  const restricted = permissions.filter((p) => p.type === "restricted");

  return (
    <section>
      <h2 className="mb-4 font-heading text-[16px] font-semibold text-[#F8FAFC]">
        Permission Scope
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {[
          { key: "read" as const, label: GROUP_LABELS.read, items: read },
          { key: "write" as const, label: GROUP_LABELS.write, items: write },
          {
            key: "restricted" as const,
            label: GROUP_LABELS.restricted,
            items: restricted,
          },
        ].map(({ key, label, items }) => (
          <div key={key} className="space-y-3">
            <span
              className="inline-block rounded-lg px-2.5 py-1 text-[11px] font-medium"
              style={{ backgroundColor: label.bg, color: label.text }}
            >
              {label.label}
            </span>
            <div className="space-y-2">
              {items.map((perm) => (
                <PermissionCard
                  key={perm.id}
                  perm={perm}
                  onRequestToggle={requestToggle}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <AlertDialog open={!!pending} onOpenChange={(o) => !o && setPending(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will change the permission for {pending?.name}. Do you want to
              continue?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmToggle}>
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  );
}
