"use client";

import { useState, type ComponentProps } from "react";
import Link from "next/link";
import { Bot, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "/agents", label: "Agents" },
  { href: "/jobs", label: "Jobs" },
  { href: "#testimonials", label: "Testimonials" },
];

export function MarketingNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-border bg-page/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Bot className="h-6 w-6 text-blue" aria-hidden />
          <span className="font-heading text-[15px] font-bold text-foreground">
            AgentSphere
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex md:gap-0.5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href as ComponentProps<typeof Link>["href"]}
              className="rounded-lg px-3 py-2 text-[13px] text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden md:flex md:items-center md:gap-2">
            <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
              <Link href="/dashboard">Sign In</Link>
            </Button>
            <Button asChild size="sm" className="rounded-xl">
              <Link href="/dashboard">Get Started →</Link>
            </Button>
          </div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground md:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent id="marketing-nav-sheet" side="right" className="w-[280px] border-border bg-surface sm:w-[320px]">
              <SheetHeader>
                <SheetTitle className="font-heading text-foreground">Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-0.5 pt-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href as ComponentProps<typeof Link>["href"]}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-[15px] text-muted-foreground transition-colors hover:bg-elevated hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                  <Button asChild variant="outline" size="default" className="w-full justify-center border-border">
                    <Link href="/dashboard" onClick={() => setOpen(false)}>Sign In</Link>
                  </Button>
                  <Button asChild size="default" className="w-full justify-center rounded-xl">
                    <Link href="/dashboard" onClick={() => setOpen(false)}>Get Started →</Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
