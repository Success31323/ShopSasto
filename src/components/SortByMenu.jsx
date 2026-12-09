"use client";
import { useState } from "react";

const OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "name-asc", label: "Name, A to Z" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
];

export default function SortByMenu() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(OPTIONS[0]);

  const choose = (option) => {
    setSelected(option);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded border bg-white px-3 py-1.5 text-sm"
      >
        Sort by: <span className="font-semibold">{selected.label}</span>
        <span>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <ul className="absolute right-0 z-10 mt-1 w-52 rounded border bg-white shadow">
          {OPTIONS.map((option) => (
            <li key={option.value}>
              <button
                onClick={() => choose(option)}
                className="w-full px-3 py-2 text-left text-sm hover:bg-gray-100"
              >
                {option.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}