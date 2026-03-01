import Link from "next/link";
import { Bot } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#0A0E1A] p-6">
      <Bot className="h-14 w-14 text-[#1E2D4A]" aria-hidden />
      <h1 className="font-heading text-2xl font-semibold text-[#F8FAFC]">
        404 — Page Not Found
      </h1>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#4F8EF7] px-5 py-2.5 text-[14px] font-medium text-white hover:bg-[#3B7EF6]"
        >
          Go Back Home
        </Link>
        <Link
          href="/dashboard"
          className="rounded-xl border border-[#1E2D4A] bg-transparent px-5 py-2.5 text-[14px] font-medium text-[#F8FAFC] hover:bg-[#0F1629]"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
