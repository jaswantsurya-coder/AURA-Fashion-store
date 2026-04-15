"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/client-api";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    apiFetch("/orders/me")
      .then(setOrders)
      .catch(() => {});
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">My Orders</h1>

      <div className="space-y-6">
        {orders.map((order) => (
          <div key={order.id} className="border rounded-2xl p-6">
            <div className="flex justify-between mb-4">
              <div>
                <p className="font-semibold">Order #{order.id}</p>
                <p className="text-sm text-gray-600">{order.status}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">${order.total.toFixed(2)}</p>
                <p className="text-sm text-gray-600">{order.paymentStatus}</p>
              </div>
            </div>

            <div className="space-y-2">
              {order.items.map((item: any) => (
                <div key={item.id} className="flex justify-between">
                  <span>{item.product.title} × {item.quantity}</span>
                  <span>${item.price.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        {!orders.length && <p>No orders yet.</p>}
      </div>
    </div>
  );
}
