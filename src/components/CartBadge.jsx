"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartBadge() {
  const { totalItems } = useCart();

  return (
    <Link href="/cart" className="relative inline-block">
      🛒
      {totalItems > 0 && (
        <span className="absolute -right-2 -top-2 rounded-full bg-teal-500 px-1.5 text-xs text-white">
          {totalItems}
        </span>
      )}
    </Link>
  );
}