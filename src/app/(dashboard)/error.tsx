"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-10 text-center">
        <AlertCircle className="mx-auto mb-4 h-10 w-10 text-[#EF4444]" aria-hidden />
        <h1 className="mb-2 font-heading text-[20px] font-semibold text-[#F8FAFC]">
          Something went wrong
        </h1>
        <p className="mb-6 text-[13px] text-[#475569]">{error.message}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-xl bg-[#4F8EF7] px-4 py-2.5 text-[13px] font-medium text-white hover:bg-[#3B7EF6]"
          >
            Try Again
          </button>
          <button
            type="button"
            onClick={() => router.push("/")}
            className="rounded-xl border border-[#1E2D4A] bg-transparent px-4 py-2.5 text-[13px] font-medium text-[#94A3B8] hover:bg-[#151D35] hover:text-[#F8FAFC]"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
