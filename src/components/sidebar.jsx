"use client";

import React from 'react'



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

const sidebar = () => {
  return (
    <div>
        <aside className='sticky'>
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
      
    </div>
  )
}

export default sidebar
