"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/dashboard-shell";
import { api } from "@/lib/api";
import type { Review } from "@/lib/types";

export default function BuyerReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  async function load() {
    setReviews(await api<Review[]>("/api/reviews/mine"));
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <DashboardShell role="buyer" title="My Reviews">
      <div className="space-y-4">
        {reviews.map((review) => (
          <article key={review._id} className="rounded-[24px] border border-line bg-paper-strong p-5">
            <p className="font-semibold">{review.productName}</p>
            <p className="text-sm text-copper">{review.rating}/5</p>
            <p className="mt-2">{review.comment}</p>
            <button
              className="mt-3 text-sm text-copper"
              onClick={async () => {
                await api(`/api/reviews/${review._id}`, { method: "DELETE" });
                toast.success("Review deleted.");
                load();
              }}
            >
              Delete
            </button>
          </article>
        ))}
      </div>
    </DashboardShell>
  );
}
