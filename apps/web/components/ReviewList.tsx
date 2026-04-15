"use client";

import { useEffect, useState } from "react";

export default function ReviewList({ productId }: { productId: string }) {
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews/product/${productId}`)
      .then((res) => res.json())
      .then(setReviews);
  }, [productId]);

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold">Reviews</h3>
      {reviews.map((review) => (
        <div key={review.id} className="border rounded-xl p-4">
          <p className="font-semibold">{review.user.name}</p>
          <p className="text-yellow-600">{"★".repeat(review.rating)}</p>
          <p className="text-gray-700">{review.comment}</p>
        </div>
      ))}
      {!reviews.length && <p>No reviews yet.</p>}
    </div>
  );
}
