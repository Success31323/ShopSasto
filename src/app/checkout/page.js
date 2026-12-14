"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING_OVER = 2000;
const SHIPPING_FEE = 100;

export default function CheckoutPage() {
  const { items, subtotal, loaded } = useCart();

  if (!loaded) {
    return (
      <section className="container mx-auto p-10 text-center text-gray-500">
        Loading your cart...
      </section>
    );
  }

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

  const shipping = subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <section className="container mx-auto grid gap-8 p-6 md:grid-cols-3">
      <div className="md:col-span-2">
        <h1 className="text-2xl font-bold">Checkout</h1>
        {/* shipping form goes here in the next commit */}
      </div>

      <div className="h-fit space-y-3 rounded border bg-white p-4">
        <h2 className="text-lg font-bold">Order Summary</h2>

        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-3 text-sm">
            <img src={item.image} alt={item.name} className="h-12 w-12 object-contain" />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-gray-500">Qty: {item.qty}</p>
            </div>
            <p className="font-semibold">${(item.price * item.qty).toFixed(2)}</p>
          </div>
        ))}

        <hr />
        <div className="flex justify-between text-sm">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
        </div>
        <hr />
        <div className="flex justify-between text-lg font-bold">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </section>
  );
}