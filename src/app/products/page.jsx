// src/app/products/page.js
import React from "react";
import sidebar from "@/components/sidebar";
import ProductItem from "@/components/ProductItem";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { Menu, MenuItem, Button } from "@mui/material";

export default function ProductsPage() {
  return (
    <section className="py-5 bg-white">
      <div className="container flex gap-4">
        {/* Left Sidebar (25% width) */}
        <div className="w-[25%]">
          <sidebar />
        </div>

        {/* Right Product Listing Area (75% width) */}
        <div className="w-[75%]">
          {/* Top Bar: product count + Sort By dropdown */}
          <div className="topStrip w-full bg-gray-100 rounded-md h-[50px] px-4 flex items-center justify-between">
            <span className="text-[15px] text-gray-700 font-[600]">
              There are 25 products.
            </span>

            {/* Sort By Menu goes here */}
          </div>

          {/* 5-Column Product Grid */}
          <div className="grid grid-cols-5 gap-5 py-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <ProductItem key={i} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-center mt-5">
            <Pagination count={10} showFirstButton showLastButton />
          </div>
        </div>
      </div>
    </section>
  );
}