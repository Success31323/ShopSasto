"use client";
import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // Load the saved list once, when the app first opens
  useEffect(() => {
    try {
      const saved = localStorage.getItem("wishlist");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  // Save the list every time it changes
  useEffect(() => {
    if (loaded) localStorage.setItem("wishlist", JSON.stringify(items));
  }, [items, loaded]);

  const isInWishlist = (id) => items.some((i) => i.id === id);

  const toggleWishlist = (product) => {
    setItems((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.filter((i) => i.id !== product.id)
        : [
            ...prev,
            {
              id: product.id,
              name: product.name,
              brand: product.brand,
              price: product.price,
              oldPrice: product.oldPrice,
              image: product.image,
              stock: product.stock,
            },
          ]
    );
  };

  const removeFromWishlist = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  return (
    <WishlistContext.Provider
      value={{
        items,
        isInWishlist,
        toggleWishlist,
        removeFromWishlist,
        totalWishlist: items.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside <WishlistProvider>");
  return ctx;
}