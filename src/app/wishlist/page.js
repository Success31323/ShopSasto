"use client";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

export default function WishlistPage() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  if (items.length === 0) {
    return (
      <section className="container mx-auto p-10 text-center">
        <h1 className="mb-3 text-2xl font-bold">Your wishlist is empty</h1>
        <Link
          href="/products"
          className="inline-block rounded bg-primary px-6 py-2 font-medium text-white transition duration-200 hover:brightness-90 hover:shadow-md active:scale-95"
        >
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section className="container mx-auto p-6">
      <h1 className="mb-4 text-2xl font-bold">My List ({items.length})</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 rounded border bg-white p-3">
            <img src={item.image} alt={item.name} className="h-20 w-20 object-contain" />

            <div className="flex-1">
              <Link href={`/products/${item.id}`} className="font-medium hover:text-primary">
                {item.name}
              </Link>
              <p className="text-sm text-gray-500">{item.brand}</p>
              <p className="font-semibold text-primary">${item.price}</p>
            </div>

            <button
              onClick={() => addToCart(item, 1)}
              disabled={item.stock === 0}
              className="rounded bg-primary px-4 py-2 text-sm font-medium text-white transition duration-200 hover:brightness-90 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:brightness-100 disabled:hover:shadow-none"
            >
              {item.stock === 0 ? "Out of stock" : "Add to Cart"}
            </button>

            <button
              onClick={() => removeFromWishlist(item.id)}
              aria-label="Remove from list"
              className="px-2 text-gray-400 transition duration-200 hover:text-red-500 active:scale-90"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}