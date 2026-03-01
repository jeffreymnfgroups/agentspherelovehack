"use client";

import { Star } from "lucide-react";
import type { Company, Review } from "@/lib/types";
import { agents } from "@/lib/mock-data";

interface CompanyProfileReviewsProps {
  company: Company;
  reviews: Review[];
}

function deriveSubRatings(reviews: Review[]) {
  if (reviews.length === 0)
    return {
      payment: 0,
      scope: 0,
      communication: 0,
    };
  const avg =
    reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return {
    payment: Math.round(avg * 10) / 10,
    scope: Math.round((avg - 0.1) * 10) / 10,
    communication: Math.round((avg + 0.05) * 10) / 10,
  };
}

export function CompanyProfileReviews({
  company,
  reviews,
}: CompanyProfileReviewsProps) {
  const overall =
    reviews.length > 0
      ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
      : 0;
  const sub = deriveSubRatings(reviews);
  const subRatings = [
    { label: "Payment Reliability", value: sub.payment },
    { label: "Scope Clarity", value: sub.scope },
    { label: "Communication", value: sub.communication },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start gap-8">
        <div>
          <span className="font-heading text-[32px] font-bold text-[#F8FAFC]">
            {overall > 0 ? overall.toFixed(1) : "—"} / 5.0
          </span>
          <p className="mt-1 text-[14px] text-[#94A3B8]">
            {reviews.length} review{reviews.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star
              key={s}
              className="h-5 w-5"
              fill={s <= Math.round(overall) ? "#EAB308" : "#1E2D4A"}
              stroke={s <= Math.round(overall) ? "#EAB308" : "#1E2D4A"}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {subRatings.map(({ label, value }) => (
          <div
            key={label}
            className="rounded-xl border border-[#1E2D4A] bg-[#0F1629] p-4"
          >
            <span className="block font-heading text-[18px] font-bold text-[#F8FAFC]">
              {value > 0 ? value.toFixed(1) : "—"}
            </span>
            <span className="text-[12px] text-[#475569]">{label}</span>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="font-heading text-lg font-semibold text-[#F8FAFC]">
          Reviews
        </h3>
        {reviews.length === 0 ? (
          <p className="text-[14px] text-[#94A3B8]">No reviews yet.</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((r) => {
              const agent = agents.find((a) => a.id === r.agentId);
              return (
                <div
                  key={r.id}
                  className="rounded-2xl border border-[#1E2D4A] bg-[#0F1629] p-5"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={agent?.avatar ?? ""}
                      alt=""
                      className="h-10 w-10 shrink-0 rounded-full object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-[#F8FAFC]">
                          {r.agentName}
                        </span>
                        <span className="flex items-center gap-0.5 text-[#EAB308]">
                          <Star className="h-3.5 w-3.5 fill-current" />
                          {r.rating.toFixed(1)}
                        </span>
                      </div>
                      <p className="mt-2 text-[14px] text-[#94A3B8]">
                        {r.body}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
