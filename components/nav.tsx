"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart, selectCount } from "@/lib/cart-store";
import { useHasMounted } from "@/lib/use-has-mounted";
import { CartIcon, SearchIcon, MenuIcon, CloseIcon } from "@/components/icons";
import { SearchDialog } from "@/components/search-dialog";
import type { SearchItem } from "@/lib/commerce";

const LINKS: [label: string, href: string][] = [
  ["New In", "/shop"],
  ["Footwear", "/shop?cat=Footwear"],
  ["Apparel", "/shop?cat=Clothing"],
  ["Outdoor Gear", "/shop?cat=Outdoor+Gear"],
];

export function Nav({ searchIndex }: { searchIndex: SearchItem[] }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const mounted = useHasMounted();
  const count = useCart(selectCount);
  const openDrawer = useCart((s) => s.openDrawer);

  return (
    <>
      <nav className="fixed inset-x-0 top-[18px] z-50 flex justify-center px-4">
        <div className="flex w-full max-w-[1080px] items-center gap-7 rounded-full border border-[var(--hairline)] bg-paper/80 py-2.5 pl-[26px] pr-3 shadow-[0_30px_60px_-25px_rgba(30,26,20,0.35),0_8px_20px_-12px_rgba(30,26,20,0.2)] backdrop-blur-xl">
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/Element72logo.png"
              alt="Element72"
              width={346}
              height={37}
              className="h-6 w-auto max-w-[140px] object-contain md:h-7 md:max-w-none"
              priority
            />
          </Link>

          <div className="ml-2 hidden gap-1.5 md:flex">
            {LINKS.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                className="rounded-full px-3.5 py-[9px] text-[13.5px] font-medium text-ink-soft transition-all duration-300 ease-brand hover:bg-ink/[0.06] hover:text-ink"
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-1">
            <button
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full transition-all duration-300 ease-brand hover:bg-ink/[0.06]"
            >
              <SearchIcon />
            </button>
            <button
              aria-label="Open cart"
              onClick={openDrawer}
              className="relative flex h-[42px] w-[42px] items-center justify-center rounded-full transition-all duration-300 ease-brand hover:bg-ink/[0.06]"
            >
              <CartIcon />
              {mounted && count > 0 && (
                <span className="absolute right-1 top-1 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-rust px-1 text-[10px] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
            <button
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="flex h-[42px] w-[42px] items-center justify-center rounded-full transition-all duration-300 ease-brand hover:bg-ink/[0.06] md:hidden"
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </nav>

      {menuOpen && (
        <div className="fixed inset-0 z-[55] flex flex-col justify-center gap-2 bg-paper/95 p-10 backdrop-blur-xl">
          <button
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
            className="absolute right-[30px] top-[30px] flex h-[42px] w-[42px] items-center justify-center rounded-full hover:bg-ink/[0.06]"
          >
            <CloseIcon />
          </button>
          <button
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(true);
            }}
            className="mb-2 flex items-center gap-3 py-2.5 text-left font-display text-[34px] font-semibold text-ink-soft transition-colors duration-300 ease-brand hover:text-ink"
          >
            <SearchIcon width={28} height={28} />
            Search
          </button>
          {LINKS.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="py-2.5 text-left font-display text-[34px] font-semibold text-ink"
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        index={searchIndex}
      />
    </>
  );
}
