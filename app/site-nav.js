"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LogOut, Search, ShoppingBag, UserRound } from "lucide-react";
import { useCart } from "./cart-provider";
import ThemeToggle from "./theme-toggle";

const links = [
  { href: "/", label: "Shop" },
  { href: "/about", label: "About" },
];

export default function SiteNav() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount } = useCart();
  const [user, setUser] = useState(null);

  useEffect(() => {
    let isCurrent = true;
    fetch("/api/auth/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => {
        if (isCurrent) setUser(data.user || null);
      })
      .catch(() => {
        if (isCurrent) setUser(null);
      });

    return () => {
      isCurrent = false;
    };
  }, [pathname]);

  async function handleSignOut() {
    const response = await fetch("/api/auth/logout", { method: "POST" });
    if (response.ok) {
      setUser(null);
      router.refresh();
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-stone-50/95 backdrop-blur">
      <div className="bg-emerald-950 text-emerald-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-[11px] sm:px-8">
          <span>Useful things for the way we live.</span>
          <span className="hidden sm:inline">Thoughtfully gathered in India</span>
        </div>
      </div>
      <div className="mx-auto flex min-h-18 max-w-7xl items-center justify-between gap-5 px-5 sm:px-8">
        <Link href="/" aria-label="Aangan home" className="shrink-0 text-2xl font-semibold tracking-tight">
          aangan<span className="text-orange-700">.</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-4 text-sm sm:gap-7">
          <Link
            href="/#products"
            className="flex items-center gap-2 text-stone-600 transition-colors hover:text-emerald-900"
          >
            <Search aria-hidden="true" size={16} strokeWidth={1.8} />
            <span className="hidden sm:inline">Discover</span>
          </Link>
          {links.filter((link) => link.href !== "/").map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={`transition-colors hover:text-emerald-800 ${pathname === link.href ? "font-semibold text-stone-950" : "text-stone-600"}`}
            >
              {link.label}
            </Link>
          ))}
          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/account" className="inline-flex items-center gap-2 text-stone-600 transition-colors hover:text-emerald-900">
                <UserRound aria-hidden="true" size={17} />
                <span className="hidden sm:inline">Account</span>
              </Link>
              <span className="hidden max-w-28 truncate text-stone-600 md:inline" title={user.email}>
                {user.name}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                aria-label="Sign out"
                title="Sign out"
                className="inline-flex items-center gap-2 text-stone-600 transition-colors hover:text-emerald-900"
              >
                <LogOut aria-hidden="true" size={16} />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              aria-current={pathname === "/login" || pathname === "/signup" ? "page" : undefined}
              className="inline-flex items-center gap-2 text-stone-600 transition-colors hover:text-emerald-900"
            >
              <UserRound aria-hidden="true" size={17} />
              <span className="hidden sm:inline">Sign in</span>
            </Link>
          )}
          <ThemeToggle />
          <Link
            href="/cart"
            aria-current={pathname === "/cart" || pathname === "/checkout" ? "page" : undefined}
            className="flex items-center gap-2 border border-stone-300 bg-white px-3 py-2 font-semibold text-stone-900 transition-colors hover:border-emerald-900 hover:text-emerald-900 sm:px-4"
          >
            <ShoppingBag aria-hidden="true" size={17} strokeWidth={1.8} />
            <span className="hidden sm:inline">Bag</span>
            <span className="grid size-5 place-items-center rounded-full bg-orange-700 text-[10px] font-semibold text-white">
              {itemCount}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}