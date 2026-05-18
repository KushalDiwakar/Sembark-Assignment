import React from "react";
import { Category, SortOption } from "../types";

interface Props {
  categories: Category[];
  selectedCategoryIds: number[];
  sort: SortOption;
  onCategoryChange: (categoryId: number) => void;
  onSortChange: (sort: SortOption) => void;
  onClear: () => void;
}

const controlStyle: React.CSSProperties = {
  border: "1px solid #d1d5db",
  borderRadius: 10,
  padding: "10px 12px",
  background: "white"
};

export const FilterBar: React.FC<Props> = ({
  categories,
  selectedCategoryIds,
  sort,
  onCategoryChange,
  onSortChange,
  onClear
}) => {
  return (
    <section
      aria-label="Product filters"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        padding: 16,
        border: "1px solid #e5e7eb",
        borderRadius: 18,
        background: "#f9fafb",
        marginBottom: 24
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
        <h1 style={{ margin: 0, fontSize: 28 }}>Products</h1>
        <button
          type="button"
          onClick={onClear}
          style={{ ...controlStyle, cursor: "pointer", fontWeight: 700 }}
        >
          Clear filters
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <label htmlFor="sort" style={{ fontWeight: 700 }}>Sort:</label>
        <select
          id="sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SortOption)}
          style={controlStyle}
        >
          <option value="">Default</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="title-asc">Title: A to Z</option>
          <option value="title-desc">Title: Z to A</option>
        </select>
      </div>

      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ fontWeight: 700, marginBottom: 8 }}>Categories:</legend>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {categories.map((category) => (
            <label
              key={category.id}
              style={{
                ...controlStyle,
                display: "flex",
                alignItems: "center",
                gap: 8,
                cursor: "pointer",
                background: selectedCategoryIds.includes(category.id) ? "#e0f2fe" : "white"
              }}
            >
              <input
                type="checkbox"
                checked={selectedCategoryIds.includes(category.id)}
                onChange={() => onCategoryChange(category.id)}
              />
              {category.name}
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  );
};
