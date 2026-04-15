"use client";

import { useEffect, useState } from "react";
import { getCartId } from "../lib/cart";
import { getUser } from "../lib/auth";

export default function CartBadge() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    async function loadCart() {
      const cartId = getCartId();
      const user = getUser();

      if (!cartId && !user) return;

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart`, {
        headers: {
          ...(cartId ? { "x-cart-id": cartId } : {})
        }
      });

      const cart = await res.json();
      const total = cart?.items?.reduce((sum: number, item: any) => sum + item.quantity, 0) || 0;
      setCount(total);
    }

    loadCart();
  }, []);

  return (
    <span className="inline-flex items-center justify-center min-w-6 h-6 px-2 text-xs bg-yellow-400 text-black rounded-full">
      {count}
    </span>
  );
}
