"use client";

import { useState } from "react";
import { saveAuth } from "../lib/auth";
import { useRouter } from "next/navigation";
import { getCartId } from "../lib/cart";

export default function AuthForm({ type }: { type: "login" | "register" }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const endpoint = type === "login" ? "/auth/login" : "/auth/register";

    const body =
      type === "login"
        ? { email: form.email, password: form.password }
        : form;

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const data = await res.json();

    if (data.token) {
      saveAuth(data.token, data.user);

      const guestCartId = getCartId();
      if (guestCartId) {
        await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cart/merge`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${data.token}`
          },
          body: JSON.stringify({ guestCartId })
        });
      }

      router.push("/account");
    }

    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      {type === "register" && (
        <input
          className="w-full border rounded-xl p-3"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      )}
      <input
        className="w-full border rounded-xl p-3"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        className="w-full border rounded-xl p-3"
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button className="px-5 py-3 rounded-xl bg-black text-white">
        {loading ? "Please wait..." : type === "login" ? "Login" : "Create Account"}
      </button>
    </form>
  );
}
