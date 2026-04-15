"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../lib/client-api";
import { getCartId } from "../lib/cart";

export default function CheckoutClient() {
  const [addresses, setAddresses] = useState<any[]>([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [coupon, setCoupon] = useState("");
  const [couponResult, setCouponResult] = useState<any>(null);

  useEffect(() => {
    apiFetch("/addresses")
      .then((data) => {
        setAddresses(data);
        if (data[0]) setSelectedAddress(data[0].id);
      })
      .catch(() => {});
  }, []);

  async function applyCoupon() {
    try {
      const result = await apiFetch("/coupons/validate", {
        method: "POST",
        body: JSON.stringify({
          code: coupon,
          subtotal: 100
        })
      });
      setCouponResult(result);
    } catch {
      alert("Invalid coupon");
    }
  }

  async function handleCheckout() {
    setLoading(true);

    const token = localStorage.getItem("token");
    const cartId = getCartId();

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/checkout-session`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        cartId,
        addressId: selectedAddress,
        couponCode: couponResult?.code
      })
    });

    const session = await res.json();

    if (session.url) {
      window.location.href = session.url;
    }

    setLoading(false);
  }

  return (
    <div className="border rounded-2xl p-6 space-y-4">
      <h2 className="text-xl font-bold">Checkout</h2>

      <div>
        <label className="block mb-2 font-medium">Select delivery address</label>
        <select
          value={selectedAddress}
          onChange={(e) => setSelectedAddress(e.target.value)}
          className="w-full border rounded-xl p-3"
        >
          {addresses.map((address) => (
            <option key={address.id} value={address.id}>
              {address.fullName} - {address.line1}, {address.city}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-2">
        <input
          value={coupon}
          onChange={(e) => setCoupon(e.target.value)}
          className="flex-1 border rounded-xl p-3"
          placeholder="Coupon code"
        />
        <button
          onClick={applyCoupon}
          className="px-4 py-3 border rounded-xl"
        >
          Apply
        </button>
      </div>

      {couponResult && (
        <p className="text-green-600">
          Coupon applied: -${couponResult.discount.toFixed(2)}
        </p>
      )}

      <button
        onClick={handleCheckout}
        disabled={loading}
        className="px-5 py-3 rounded-xl bg-black text-white"
      >
        {loading ? "Redirecting..." : "Pay with Stripe / Google Pay"}
      </button>
    </div>
  );
}
