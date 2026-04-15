"use client";

import { useState } from "react";
import { apiFetch } from "../lib/client-api";

export default function AddToWishlistButton({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(false);

  async function handleAdd() {
    setLoading(true);
    try {
      await apiFetch("/wishlist", {
        method: "POST",
        body: JSON.stringify({ productId })
      });
      alert("Added to wishlist");
    } catch {
      alert("Please login first");
    }
    setLoading(false);
  }

  return (
    <button
      onClick={handleAdd}
      disabled={loading}
      className="px-4 py-2 rounded-xl border"
    >
      {loading ? "Saving..." : "Add to Wishlist"}
    </button>
  );
}
