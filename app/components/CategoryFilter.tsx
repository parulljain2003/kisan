"use client";

import { useState } from "react";
import { categories } from "@/app/data/products";

export default function CategoryFilter({
  selected,
  onSelect,
}: {
  selected: string;
  onSelect: (category: string) => void;
}) {
  return (
    <div className="category-filter">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className={`category-btn ${selected === cat ? "active" : ""}`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
