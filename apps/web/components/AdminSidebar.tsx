"use client";

import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside className="border rounded-2xl p-4 h-fit">
      <h2 className="text-lg font-bold mb-4">Admin</h2>
      <nav className="space-y-2">
        <Link href="/admin" className="block hover:text-blue-600">Dashboard</Link>
        <Link href="/admin/products" className="block hover:text-blue-600">Products</Link>
        <Link href="/admin/orders" className="block hover:text-blue-600">Orders</Link>
        <Link href="/admin/inventory" className="block hover:text-blue-600">Inventory</Link>
      </nav>
    </aside>
  );
}
