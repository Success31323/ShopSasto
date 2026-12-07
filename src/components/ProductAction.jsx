"use client";
import { useState } from "react";

export default function ProductActions({ product }) {
  const [qty, setQty] = useState(1);
  const outOfStock = product.stock === 0;

  const dec = () => setQty((q) => Math.max(1, q - 1));
  const inc = () => setQty((q) => Math.min(product.stock, q + 1));

  const handleAddToCart = () => {
    // Step 4 replaces this with the real cart
    console.log("add to cart", product.id, qty);
  };

  return (
    <div className="space-y-4">
      {/* Qty selector */}
      <div className="flex items-center gap-3">
        <span className="font-medium">Qty</span>
        <div className="flex items-center rounded border">
          <button onClick={dec} className="px-3 py-1" disabled={outOfStock}>−</button>
          <span className="w-10 text-center">{qty}</span>
          <button onClick={inc} className="px-3 py-1" disabled={outOfStock}>+</button>
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleAddToCart}
          disabled={outOfStock}
          className="rounded bg-teal-500 px-6 py-2 text-white disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {outOfStock ? "Out of stock" : "Add to Cart"}
        </button>
        <button className="rounded border px-6 py-2">♡ Add to My List</button>
      </div>
    </div>
  );
}