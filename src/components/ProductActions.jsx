"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductActions({ product }) {
  const [qty, setQty] = useState(1);
  const { toggleWishlist, isInWishlist } = useWishlist();
  const liked = isInWishlist(product.id);
  const outOfStock = product.stock === 0;
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const inc = () => setQty((q) => Math.min(product.stock, q + 1));
  const dec = () => setQty((q) => Math.max(1, q - 1));

    const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="flex items-center gap-3">
      {/* Qty box */}
      <div className="flex h-10 w-16 items-center rounded border">
        <span className="flex-1 text-center text-sm">{qty}</span>
        <div className="flex h-full flex-col border-l">
          <button
            onClick={inc}
            disabled={outOfStock}
            aria-label="Increase quantity"
            className="flex-1 px-1.5 text-[9px] leading-none transition hover:bg-gray-100"
          >
            ▲
          </button>
          <button
            onClick={dec}
            disabled={outOfStock}
            aria-label="Decrease quantity"
            className="flex-1 border-t px-1.5 text-[9px] leading-none transition hover:bg-gray-100"
          >
            ▼
          </button>
        </div>
      </div>

      {/* Add to cart */}
      <button
        onClick={handleAddToCart}
        disabled={outOfStock}
        className="flex items-center gap-2 rounded bg-primary px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:brightness-90 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:brightness-100 disabled:hover:shadow-none"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        </svg>
            {outOfStock ? "Out of stock" : added ? "Added ✓" : "Add to Cart"}
      </button>

      {/* Wishlist heart */}
      <button
        onClick={() => toggleWishlist(product)}
        aria-label="Add to wishlist"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition duration-200 hover:bg-gray-300 hover:text-red-500 active:scale-90"
      >
        <svg
          viewBox="0 0 24 24"
          className={`h-5 w-5 ${liked ? "fill-red-500 text-red-500" : "fill-none"}`}
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      </button>
    </div>
  );
}