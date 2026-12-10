"use client";
import { useCart } from "@/context/CartContext";

export default function CartCount() {
  const { totalItems } = useCart();

  if (totalItems === 0) return null;

  return (
    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-semibold text-white">
      {totalItems}
    </span>
  );
}