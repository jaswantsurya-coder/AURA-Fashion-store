"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

export default function ProductViewTracker({
  productId,
  slug,
  title
}: {
  productId: string;
  slug: string;
  title: string;
}) {
  useEffect(() => {
    posthog.capture("product_viewed", {
      productId,
      slug,
      title
    });
  }, [productId, slug, title]);

  return null;
}
