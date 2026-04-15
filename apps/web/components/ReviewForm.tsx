"use client";

import { useState } from "react";
import { getToken } from "../lib/auth";

export default function ReviewForm({ productId }: { productId: string }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  async function submitReview(e: React.FormEvent) {
    e.preventDefault();
    const token = getToken();

    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        productId,
        rating,
        comment
      })
    });

    setComment("");
    alert("Review submitted");
  }

  return (
    <form onSubmit={submitReview} className="space-y-4 border rounded-xl p-4">
      <h3 className="font-semibold">Write a review</h3>
      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="border rounded-xl p-2"
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        className="w-full border rounded-xl p-3"
        placeholder="Write your review"
      />
      <button className="px-4 py-2 bg-black text-white rounded-xl">
        Submit Review
      </button>
    </form>
  );
}
