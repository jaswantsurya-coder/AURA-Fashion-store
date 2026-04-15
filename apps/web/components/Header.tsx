"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getUser } from "../lib/auth";
import CartBadge from "./CartBadge";

export default function Header() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    setUser(getUser());
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-tactile-cream text-tactile-text px-6 py-6 border-b border-gray-100">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tighter font-serif uppercase">
          AURA
        </Link>
        
        <nav className="hidden md:flex items-center gap-8 text-[10px] font-medium tracking-[0.2em] uppercase text-tactile-subtext">
          <Link href="/shop" className="hover:text-tactile-text transition-colors">Collections</Link>
          <Link href="/shop" className="hover:text-tactile-text transition-colors">Objects</Link>
          <Link href="/showroom" className="hover:text-tactile-text transition-colors">Showroom</Link>
          <Link href="/shop" className="hover:text-tactile-text transition-colors">Archive</Link>
        </nav>

        <div className="flex items-center gap-6">
          <Link href="/cart" className="relative group">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            <div className="absolute -top-2 -right-2">
              <CartBadge />
            </div>
          </Link>
          <Link href={user ? "/account" : "/login"} className="text-tactile-text">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
          </Link>
        </div>
      </div>
    </header>
  );
}
