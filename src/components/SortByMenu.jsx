"use client";

import React, { useState } from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

export default function SortByMenu() {
  const [sortBy, setSortBy] = useState("Name, A to Z");
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (option) => {
    if (typeof option === "string") {
      setSortBy(option);
    }
    setAnchorEl(null);
  };

  return (
    <div className="flex items-center gap-3 relative">
      <span className="text-[14px] text-gray-700 font-[600]">Sort By:</span>

      "use client";

import React, { useState } from "react";
import Button from "@mui/material/Button";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";

export default function SortByMenu() {
  const [sortBy, setSortBy] = useState("Name, A to Z");
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = (option) => {
    if (typeof option === "string") {
      setSortBy(option);
    }
    setAnchorEl(null);
  };

  return (
    <div className="flex items-center gap-3 relative">
      <span className="text-[14px] text-gray-700 font-[600]">Sort By:</span>

      <Button
        onClick={handleClick}
        className="!bg-white !text-gray-900 !capitalize !px-3 !py-1 !text-[14px] !font-[600] !shadow-sm"
      >
        {sortBy}
      </Button>

      <Menu anchorEl={anchorEl} open={open} onClose={() => handleClose()}>
        <MenuItem onClick={() => handleClose("Name, A to Z")}>Name, A to Z</MenuItem>
        <MenuItem onClick={() => handleClose("Name, Z to A")}>Name, Z to A</MenuItem>
        <MenuItem onClick={() => handleClose("Price, Low to High")}>Price, Low to High</MenuItem>
        <MenuItem onClick={() => handleClose("Price, High to Low")}>Price, High to Low</MenuItem>
      </Menu>
    </div>
  );
}