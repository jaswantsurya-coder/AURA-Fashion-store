"use client";

import { useState } from "react";
import { getCartId, setCartId } from "../lib/cart";
import { getUser } from "../lib/auth";
import posthog from "posthog-js";

export default function AddToCartButton({ productId }: { productId: string }) {
  const [loading, setLoading] = useState(false);

  async function handleAddToCart() {
    setLoading(true);

    const user = getUser();
    const cartId = getCartId();

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/items`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        cartId,
        userId: user?.id,
        productId,
        quantity: 1
      })
    });

    const cart = await res.json();

    if (cart?.id) {
      setCartId(cart.id);
    }

    posthog.capture("added_to_cart", {
      productId
    });

    alert("Added to cart");
    setLoading(false);
  }

  return (
    <button
      onClick={handleAddToCart}
      disabled={loading}
      className="px-5 py-3 rounded-xl bg-yellow-400 font-semibold"
    >
      {loading ? "Adding..." : "Add to Cart"}
    </button>
  );
}
