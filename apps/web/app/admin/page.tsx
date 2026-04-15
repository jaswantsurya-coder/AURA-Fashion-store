"use client";

import { useEffect, useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";
import { getToken } from "../../lib/auth";

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    async function load() {
      const token = getToken();
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/stats`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      setStats(data);
    }
    load();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-[240px_1fr] gap-8">
      <AdminSidebar />
      <div>
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        {stats ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="border rounded-2xl p-6">
              <p className="text-gray-600">Users</p>
              <p className="text-3xl font-bold">{stats.users}</p>
            </div>
            <div className="border rounded-2xl p-6">
              <p className="text-gray-600">Products</p>
              <p className="text-3xl font-bold">{stats.products}</p>
            </div>
            <div className="border rounded-2xl p-6">
              <p className="text-gray-600">Orders</p>
              <p className="text-3xl font-bold">{stats.orders}</p>
            </div>
            <div className="border rounded-2xl p-6">
              <p className="text-gray-600">Revenue</p>
              <p className="text-3xl font-bold">${Number(stats.revenue).toFixed(2)}</p>
            </div>
          </div>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </div>
  );
}
