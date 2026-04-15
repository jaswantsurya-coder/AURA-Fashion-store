"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/shop?q=${encodeURIComponent(query)}`);
  }

  return (
    <form onSubmit={handleSearch} className="flex w-full max-w-xl">
      <input
        className="w-full border rounded-l-xl p-3 text-black"
        placeholder="Search products"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className="px-5 bg-yellow-400 rounded-r-xl font-semibold">
        Search
      </button>
    </form>
  );
}
