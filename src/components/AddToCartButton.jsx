"use client";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const outOfStock = product.stock === 0;

  const handleClick = () => {
    addToCart(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <button
      onClick={handleClick}
      disabled={outOfStock}
      className="mt-3 w-full rounded bg-primary py-2 text-sm font-medium text-white transition duration-200 hover:brightness-90 hover:shadow-md active:scale-95 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:brightness-100 disabled:hover:shadow-none"
    >
      {outOfStock ? "Out of stock" : added ? "Added ✓" : "Add to Cart"}
    </button>
  );
}