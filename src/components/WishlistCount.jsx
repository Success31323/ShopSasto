"use client";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistCount() {
  const { totalWishlist } = useWishlist();

  if (totalWishlist === 0) return null;

  return (
    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white">
      {totalWishlist}
    </span>
  );
}