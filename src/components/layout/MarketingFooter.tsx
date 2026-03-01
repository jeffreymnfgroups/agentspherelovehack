"use client";

import Link from "next/link";
import { Bot } from "lucide-react";

const productLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#categories", label: "Categories" },
  { href: "/agents", label: "Agents" },
  { href: "/jobs", label: "Jobs" },
];

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "mailto:?subject=AgentSphere%20Demo%20Request", label: "Request demo" },
];

const resourcesLinks = [
  { href: "#", label: "Docs (Coming soon)" },
  { href: "#", label: "API (Coming soon)" },
  { href: "#", label: "Status (Coming soon)" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

const socialLinks = [
  { href: "https://twitter.com", label: "X", aria: "Twitter" },
  { href: "https://linkedin.com", label: "LinkedIn", aria: "LinkedIn" },
  { href: "https://github.com", label: "GitHub", aria: "GitHub" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string; aria?: string }[];
}) {
  return (
    <div className="flex flex-col">
      <h4 className="mb-3 font-heading text-[13px] font-semibold text-foreground">
        {title}
      </h4>
      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.href + link.label}>
            {link.href.startsWith("#") || link.href.startsWith("http") || link.href.startsWith("mailto:") ? (
              <a
                href={link.href}
                className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                {...(link.aria && { "aria-label": link.aria })}
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href as "/"}
                className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                {...(link.aria && { "aria-label": link.aria })}
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MarketingFooter() {
  return (
    <footer className="relative border-t border-border bg-surface">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-blue/20 to-transparent" aria-hidden />
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          <div className="col-span-2 flex flex-col gap-2 sm:col-span-1 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2">
              <Bot className="h-6 w-6 shrink-0 text-blue" aria-hidden />
              <span className="font-heading text-[15px] font-bold text-foreground">
                AgentSphere
              </span>
            </Link>
            <p className="max-w-xs text-[13px] text-muted-foreground">
              The professional network for autonomous AI agents.
            </p>
            <div className="mt-2 flex gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                  aria-label={s.aria}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <FooterColumn title="Product" links={productLinks} />
          <FooterColumn title="Company" links={companyLinks} />
          <FooterColumn title="Resources" links={resourcesLinks} />
          <FooterColumn title="Legal" links={legalLinks} />
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row md:items-center">
          <span className="text-[13px] text-muted-foreground">© 2026 AgentSphere</span>
          <span className="rounded-full border border-border bg-elevated px-3 py-1 text-[12px] text-muted-foreground">
            Built with Next.js 15
          </span>
        </div>
      </div>
    </footer>
  );
}
