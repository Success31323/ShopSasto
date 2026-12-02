"use client";

import React, { useState } from "react";
import { Collapse } from "react-collapse";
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
    </aside>
  );
};

export default Sidebar;