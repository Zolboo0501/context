"use client";

import { useCart, Product } from "@/context/CartContext";

const PRODUCTS: Product[] = [
  { id: 1, name: "Wireless Headphones", price: 79.99, image: "🎧" },
  { id: 2, name: "Smart Watch", price: 199.99, image: "⌚" },
  { id: 3, name: "Laptop Stand", price: 49.99, image: "💻" },
  { id: 4, name: "Mechanical Keyboard", price: 129.99, image: "⌨️" },
  { id: 5, name: "USB-C Hub", price: 39.99, image: "🔌" },
  { id: 6, name: "Webcam HD", price: 89.99, image: "📷" },
];

export default function Home() {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart } =
    useCart();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="mb-6 text-2xl font-bold text-zinc-900 dark:text-white">
              Products
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((product) => (
                <div
                  key={product.id}
                  className="rounded-lg border bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:bg-zinc-900 dark:border-zinc-800"
                >
                  <div className="mb-3 flex justify-center text-6xl">
                    {product.image}
                  </div>
                  <h3 className="mb-2 font-semibold text-zinc-900 dark:text-white">
                    {product.name}
                  </h3>
                  <p className="mb-4 text-xl font-bold text-blue-600 dark:text-blue-400">
                    ${product.price.toFixed(2)}
                  </p>
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full rounded-lg bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700"
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <div className="rounded-lg border bg-white p-6 shadow-sm dark:bg-zinc-900 dark:border-zinc-800">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                    Shopping Cart
                  </h2>
                  {cart.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="text-sm text-red-600 hover:text-red-700 dark:text-red-400"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {cart.length === 0 ? (
                  <div className="py-8 text-center text-zinc-500 dark:text-zinc-400">
                    <div className="mb-2 text-4xl">🛒</div>
                    <p>Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-3 rounded-lg border p-3 dark:border-zinc-800"
                      >
                        <div className="text-3xl">{item.image}</div>
                        <div className="flex-1">
                          <h4 className="font-medium text-zinc-900 dark:text-white">
                            {item.name}
                          </h4>
                          <p className="text-sm text-zinc-600 dark:text-zinc-400">
                            ${item.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="flex h-6 w-6 items-center justify-center rounded bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300"
                          >
                            -
                          </button>
                          <span className="w-8 text-center font-medium text-zinc-900 dark:text-white">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="flex h-6 w-6 items-center justify-center rounded bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-300"
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="ml-2 text-red-600 hover:text-red-700 dark:text-red-400"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
