"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function ProductAction({ product }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  const outOfStock = product.stock === 0;

  const dec = () => setQty((q) => Math.max(1, q - 1));
  const inc = () => setQty((q) => Math.min(product.stock, q + 1));

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="font-medium">Qty</span>
        <div className="flex items-center rounded border">
          <button onClick={dec} className="px-3 py-1" disabled={outOfStock}>−</button>
          <span className="w-10 text-center">{qty}</span>
          <button onClick={inc} className="px-3 py-1" disabled={outOfStock}>+</button>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleAddToCart}
          disabled={outOfStock}
          className="rounded bg-teal-500 px-6 py-2 text-white disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {outOfStock ? "Out of stock" : added ? "Added ✓" : "Add to Cart"}
        </button>
        <button className="rounded border px-6 py-2">♡ Add to My List</button>
      </div>
    </div>
  );
}