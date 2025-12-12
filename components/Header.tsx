"use client";

import { useCart } from "@/context/CartContext";

export default function Header() {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-zinc-900 dark:text-white">
            🛍️ Shop
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 dark:bg-zinc-800">
              <span className="text-2xl">🛒</span>
              <span className="font-semibold text-zinc-900 dark:text-white">
                {totalItems}
              </span>
            </div>
            {totalItems > 0 && (
              <div className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {totalItems}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
