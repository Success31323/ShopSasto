"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, updateQty, removeFromCart, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <section className="container mx-auto p-10 text-center">
        <h1 className="mb-3 text-2xl font-bold">Your cart is empty</h1>
        <Link href="/products" className="text-teal-600 underline">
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
          <div key={item.id} className="flex items-center gap-4 rounded border p-3">
            <img src={item.image} alt={item.name} className="h-20 w-20 rounded object-cover" />

            <div className="flex-1">
              <Link href={`/products/${item.id}`} className="font-medium">
                {item.name}
              </Link>
              <p className="text-sm text-gray-500">Rs. {item.price}</p>
            </div>

            <div className="flex items-center rounded border">
              <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-3 py-1">−</button>
              <span className="w-8 text-center">{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-3 py-1">+</button>
            </div>

            <p className="w-24 text-right font-semibold">Rs. {item.price * item.qty}</p>

            <button onClick={() => removeFromCart(item.id)} className="text-red-500">
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="h-fit space-y-3 rounded border p-4">
        <h2 className="text-lg font-bold">Order Summary</h2>
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>Rs. {subtotal}</span>
        </div>
        <hr />
        <Link
          href="/checkout"
          className="block rounded bg-teal-500 py-2 text-center text-white"
        >
          Proceed to Checkout
        </Link>
      </div>
    </section>
  );
}