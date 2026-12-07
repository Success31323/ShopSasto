"use client";

import React from "react";
import Sidebar from "@/components/Sidebar";
import SortByMenu from "@/components/SortByMenu";
import ProductItem from "@/components/ProductItem";
import Pagination from "@mui/material/Pagination";

export default function ProductsPage() {
  return (
    <section className="py-5 bg-white">
      <div className="container flex gap-4">
        <div className="w-[25%]">
          <Sidebar />
        </div>

        <div className="w-[75%]">
          <div className="topStrip w-full bg-gray-100 rounded-md h-[50px] px-4 flex items-center justify-between">
            <span className="text-[15px] text-gray-700 font-[600]">
              There are 25 products.
            </span>

            <SortByMenu />
          </div>

          <div className="grid grid-cols-5 gap-5 py-5">
            {Array.from({ length: 10 }).map((_, i) => (
              <ProductItem key={i} />
            ))}
          </div>

          <div className="flex items-center justify-center mt-5">
            <Pagination count={10} showFirstButton showLastButton />
          </div>
        </div>
      </div>
    </section>
  );
}