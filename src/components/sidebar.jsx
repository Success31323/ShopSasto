"use client";

import React, { useState } from "react";
import { Collapse } from "react-collapse";
import RangeSlider from "react-range-slider-input";
import { Checkbox, FormControlLabel, FormGroup, Button } from "@mui/material";
import { FaAngleDown, FaAngleUp, FaStar } from "react-icons/fa";

const categories = [
  "Fruits & Vegetables",
  "Meats & Seafood",
  "Breakfast & Dairy",
  "Breads & Bakery",
  "Beverages",
  "Frozen Foods",
  "Biscuits & Snacks",
  "Grocery & Staples",
];

const Sidebar = () => {
    const [isOpenCategoryFilter, setIsOpenCategoryFilter] = useState(true);
    const [isOpenRatingFilter, setIsOpenRatingFilter] = useState(true);
    const [price, setPrice] = useState([0, 1000]);

  return (
    <aside className="sidebar sticky top-[150px]">
        <div className="box mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[16px] font-[600] text-gray-700">
            Shop by Category
          </h3>
          <Button
            onClick={() => setIsOpenCategoryFilter(!isOpenCategoryFilter)}
            className="!min-w-[35px] !w-[35px] !h-[35px] !rounded-full !text-gray-800"
          >
            {isOpenCategoryFilter ? <FaAngleUp size={18} /> : <FaAngleDown size={18} />}
          </Button>
        </div>

        <Collapse isOpened={isOpenCategoryFilter}>
          <div className="max-h-[250px] overflow-y-scroll pr-2">
            <FormGroup>
              {categories.map((cat, idx) => (
                <FormControlLabel
                  key={idx}
                  control={<Checkbox size="small" />}
                  label={cat}
                />
              ))}
            </FormGroup>
          </div>
        </Collapse>
      </div>



      <div className="box mb-5">
        <h3 className="text-[16px] font-[600] text-gray-700 mb-4">
          Filter by Price
        </h3>

        <RangeSlider
          value={price}
          onInput={setPrice}
          min={0}
          max={1000}
          step={5}
        />

        <div className="flex items-center justify-between mt-3 text-[14px] font-[600] text-gray-700">
          <span>From: ${price[0]}</span>
          <span>To: ${price[1]}</span>
        </div>
      </div>



      <div className="box">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[16px] font-[600] text-gray-700">
            Filter by Rating
          </h3>
          <Button
            onClick={() => setIsOpenRatingFilter(!isOpenRatingFilter)}
            className="!min-w-[35px] !w-[35px] !h-[35px] !rounded-full !text-gray-800"
          >
            {isOpenRatingFilter ? <FaAngleUp size={18} /> : <FaAngleDown size={18} />}
          </Button>
        </div>

        <Collapse isOpened={isOpenRatingFilter}>
          <div className="flex flex-col gap-1">
            {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center gap-1">
                <Checkbox size="small" />
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: stars }).map((_, idx) => (
                    <FaStar key={idx} size={16} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Collapse>


        </div>
    </aside>
  );
};

export default Sidebar;