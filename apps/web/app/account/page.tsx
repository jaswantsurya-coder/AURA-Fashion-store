"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "../../lib/client-api";
import { logout } from "../../lib/auth";
import { useRouter } from "next/navigation";

export default function AccountPage() {
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    apiFetch("/auth/me")
      .then(setUser)
      .catch(() => router.push("/login"));
  }, [router]);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">My Account</h1>
      {user ? (
        <div className="border rounded-2xl p-6 space-y-3">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <button
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="px-4 py-2 rounded-xl bg-black text-white"
          >
            Logout
          </button>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
