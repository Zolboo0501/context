"use client";

import { useCart } from "@/context/CartContext";

export default function Footer() {
  const { getTotalPrice, getTotalItems } = useCart();
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  return (
    <footer className="border-t bg-white dark:bg-zinc-900 dark:border-zinc-800">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            © 2024 Shop Cart Example - Built with Next.js & Context API
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-zinc-100 px-4 py-2 dark:bg-zinc-800">
              <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Cart Items:
              </span>
              <span className="ml-2 text-lg font-bold text-zinc-900 dark:text-white">
                {totalItems}
              </span>
            </div>

            <div className="rounded-lg bg-blue-100 px-4 py-2 dark:bg-blue-900">
              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Total:
              </span>
              <span className="ml-2 text-lg font-bold text-blue-900 dark:text-white">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
