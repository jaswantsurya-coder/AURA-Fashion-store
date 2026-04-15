"use client";

import { useEffect, useMemo, useState } from "react";
import { getCartId } from "../lib/cart";
import { getToken } from "../lib/auth";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CartClient() {
  const [cart, setCart] = useState<any>(null);
  const router = useRouter();

  async function loadCart() {
    const cartId = getCartId();
    const token = getToken();

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart`, {
      headers: {
        ...(cartId ? { "x-cart-id": cartId } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      }
    });

    const data = await res.json();
    setCart(data);
  }

  async function updateQuantity(cartItemId: string, quantity: number) {
    if (quantity < 1) return;
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/items/${cartItemId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ quantity })
    });
    loadCart();
  }

  async function removeItem(cartItemId: string) {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/items/${cartItemId}`, {
      method: "DELETE"
    });
    loadCart();
  }

  useEffect(() => {
    loadCart();
  }, []);

  const subtotal = useMemo(() => {
    return (
      cart?.items?.reduce(
        (sum: number, item: any) => sum + item.product.price * item.quantity,
        0
      ) || 0
    );
  }, [cart]);

  if (!cart) return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <p className="text-[10px] uppercase tracking-[0.3em] text-tactile-subtext animate-pulse">Establishing Connection...</p>
    </div>
  );

  return (
    <div className="bg-tactile-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <h1 className="text-6xl font-serif font-bold tracking-tight mb-2">Your Selection</h1>
        <p className="text-[10px] uppercase tracking-[0.3em] text-tactile-subtext mb-16">
          A curated collection of items chosen for their timeless aesthetic and enduring quality.
        </p>

        <div className="grid lg:grid-cols-[1fr_400px] gap-20 items-start">
          <div className="space-y-12">
            {cart.items?.length ? (
              cart.items.map((item: any) => (
                <div key={item.id} className="flex flex-col sm:flex-row gap-8 pb-12 border-b border-gray-100 last:border-0 group">
                  <div className="relative aspect-[4/5] w-full sm:w-48 bg-tactile-gray overflow-hidden">
                    <Image
                      src={item.product.images?.[0]?.url || "https://via.placeholder.com/400x500"}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="text-lg font-medium tracking-tight uppercase mb-1">{item.product.title}</h2>
                        <p className="text-[10px] text-tactile-subtext uppercase tracking-[0.2em] mb-4">
                          {item.product.category?.name || "Artifact"}
                        </p>
                        <p className="text-[10px] text-tactile-subtext uppercase tracking-widest">
                          Size: {item.size || "O/S"} &nbsp; • &nbsp; Color: {item.color || "Stone"}
                        </p>
                      </div>
                      <p className="font-serif text-lg">${item.product.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
                    </div>

                    <div className="flex items-center justify-between mt-8">
                      <div className="flex items-center border border-gray-100 bg-white shadow-sm">
                        <button
                          className="w-10 h-10 flex items-center justify-center text-tactile-subtext hover:text-tactile-text transition-colors"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span className="w-10 text-center text-xs font-medium">{item.quantity}</span>
                        <button
                          className="w-10 h-10 flex items-center justify-center text-tactile-subtext hover:text-tactile-text transition-colors"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="text-[9px] font-bold tracking-[0.2em] uppercase text-tactile-subtext hover:text-red-800 transition-colors flex items-center gap-2 group-hover:text-tactile-text"
                        onClick={() => removeItem(item.id)}
                      >
                         <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                         Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center border border-dashed border-gray-200">
                <p className="text-[10px] uppercase tracking-[0.3em] text-tactile-subtext mb-8">Your selection is currently empty.</p>
                <Link href="/shop" className="text-[10px] font-bold tracking-[0.2em] uppercase border-b border-tactile-text pb-1">Archive</Link>
              </div>
            )}
          </div>

          <div className="bg-white p-10 shadow-sm border border-gray-50 sticky top-32">
            <h2 className="text-2xl font-serif font-bold mb-10 tracking-tight">Summary</h2>
            <div className="space-y-6 text-[11px] uppercase tracking-widest font-medium">
              <div className="flex justify-between">
                <span className="text-tactile-subtext">Subtotal</span>
                <span>${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-tactile-subtext">Shipping</span>
                  <span className="text-[9px] text-tactile-subtext lowercase mt-1 italic">Calculated at next step</span>
              </div>
              <div className="flex justify-between">
                <span className="text-tactile-subtext">Estimated Tax</span>
                <span>$0.00</span>
              </div>
              <div className="pt-6 border-t border-gray-100 flex justify-between items-baseline">
                <span className="text-lg font-bold">Total</span>
                <span className="text-2xl font-serif font-bold">${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <button
              onClick={() => router.push("/checkout")}
              className="w-full mt-10 bg-tactile-green text-white py-5 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-opacity-95 transition-all flex items-center justify-center gap-3"
            >
              Proceed to Checkout
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 1L13 5M13 5L9 9M13 5H1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>

            <div className="mt-10 pt-8 border-t border-gray-100">
               <div className="flex gap-4 items-center mb-4">
                  <div className="w-10 h-10 bg-tactile-cream flex items-center justify-center">
                     <svg width="20" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/></svg>
                  </div>
                  <div className="flex flex-col">
                     <span className="text-[9px] font-bold uppercase tracking-widest">Secure Transaction</span>
                     <span className="text-[8px] text-tactile-subtext leading-tight uppercase tracking-wider">Payments are encrypted and processed by sustainable banking partners.</span>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
