"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, updateQty, removeFromCart, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <section className="container mx-auto p-10 text-center">
        <h1 className="mb-3 text-2xl font-bold">Your cart is empty</h1>
        <Link
          href="/products"
          className="inline-block rounded bg-primary px-6 py-2 font-medium text-white transition duration-200 hover:brightness-90 hover:shadow-md active:scale-95"
        >
          Continue shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="container mx-auto grid gap-8 p-6 md:grid-cols-3">
      {/* Items */}
      <div className="space-y-4 md:col-span-2">
        <h1 className="text-2xl font-bold">Your Cart</h1>

        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 rounded border bg-white p-3">
            <img src={item.image} alt={item.name} className="h-20 w-20 object-contain" />

            <div className="flex-1">
              <Link href={`/products/${item.id}`} className="font-medium hover:text-primary">
                {item.name}
              </Link>
              <p className="text-sm text-gray-500">${item.price}</p>
            </div>

            <div className="flex items-center rounded border">
              <button
                onClick={() => updateQty(item.id, item.qty - 1)}
                className="px-3 py-1 transition hover:bg-gray-100"
              >
                −
              </button>
              <span className="w-8 text-center">{item.qty}</span>
              <button
                onClick={() => updateQty(item.id, item.qty + 1)}
                className="px-3 py-1 transition hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <p className="w-20 text-right font-semibold">
              ${(item.price * item.qty).toFixed(2)}
            </p>

            <button
              onClick={() => removeFromCart(item.id)}
              aria-label="Remove item"
              className="px-2 text-gray-400 transition duration-200 hover:text-red-500 active:scale-90"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="h-fit space-y-3 rounded border bg-white p-4">
        <h2 className="text-lg font-bold">Order Summary</h2>
        <div className="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <hr />
        <button className="w-full rounded bg-primary py-2 font-medium text-white transition duration-200 hover:brightness-90 hover:shadow-md active:scale-95">
                  <Link
          href="/checkout"
          className="block w-full rounded bg-primary py-2 text-center font-medium text-white transition duration-200 hover:brightness-90 hover:shadow-md active:scale-95"
        >
          Proceed to Checkout
        </Link>
        </button>
      </div>
    </section>
  );
}