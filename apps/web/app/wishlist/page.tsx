"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/client-api";
import Link from "next/link";

export default function WishlistPage() {
  const [items, setItems] = useState<any[]>([]);

  useEffect(() => {
    apiFetch("/wishlist")
      .then(setItems)
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">Wishlist</h1>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/product/${item.product.slug}`}
            className="border rounded-2xl p-4"
          >
            <h2 className="font-semibold">{item.product.title}</h2>
            <p>${item.product.price.toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
