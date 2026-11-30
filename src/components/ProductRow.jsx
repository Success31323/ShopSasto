import React from "react";
import Link from "next/link";
import { IoIosArrowRoundForward } from "react-icons/io";
import ProductSlider from "./ProductSlider";

const ProductRow = ({ title }) => {
  return (
    <section className="py-5 bg-white">
      <div className="container">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[20px] text-gray-800 font-[600]">{title}</h2>

          <Link
            href="/"
            className="flex items-center gap-1 text-[15px] text-gray-700 font-[600] hover:text-primary transition"
          >
            View All <IoIosArrowRoundForward size={25} />
          </Link>
        </div>

        <ProductSlider />
      </div>
    </section>
  );
};

export default ProductRow;