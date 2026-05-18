import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FilterBar } from "../components/FilterBar";
import { ProductCard } from "../components/ProductCard";
import { getCategories, getProducts } from "../services/api";
import {
  clearSavedFilters,
  filtersToSearch,
  hasFilters,
  loadFilters,
  saveFilters,
  searchToFilters
} from "../services/filterPersistence";
import { Category, Product, SortOption } from "../types";

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: 22
};

export const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const latestProductsRequest = useRef(0);

  const currentFilters = useMemo(() => searchToFilters(location.search), [location.search]);
  const selectedCategoryIds = currentFilters.categoryIds;
  const sort = currentFilters.sort;

  useEffect(() => {
    if (location.search) return;

    const savedFilters = loadFilters();
    const savedSearch = filtersToSearch(savedFilters);

    if (savedSearch) {
      navigate({ pathname: "/", search: savedSearch }, { replace: true });
    }
  }, [location.search, navigate]);

  const updateQuery = useCallback(
    (nextCategoryIds: number[], nextSort: SortOption) => {
      const nextFilters = { categoryIds: nextCategoryIds, sort: nextSort };
      saveFilters(nextFilters);
      navigate({ pathname: "/", search: filtersToSearch(nextFilters) });
    },
    [navigate]
  );

  const clearFilters = useCallback(() => {
    clearSavedFilters();
    navigate({ pathname: "/", search: "" });
  }, [navigate]);

  useEffect(() => {
    getCategories()
      .then(setCategories)
      .catch(() => setError("Categories could not be loaded."));
  }, []);

  useEffect(() => {
    // Important: when / is opened after visiting another page, we first restore the
    // saved query string. Do not fetch all products during that temporary empty-search render.
    if (!location.search && hasFilters(loadFilters())) {
      return;
    }

    const requestId = latestProductsRequest.current + 1;
    latestProductsRequest.current = requestId;

    setLoading(true);
    setError("");

    getProducts({ categoryIds: selectedCategoryIds, sort })
      .then((nextProducts) => {
        if (latestProductsRequest.current === requestId) {
          setProducts(nextProducts);
        }
      })
      .catch(() => {
        if (latestProductsRequest.current === requestId) {
          setError("Products could not be loaded. Please try again.");
          setProducts([]);
        }
      })
      .finally(() => {
        if (latestProductsRequest.current === requestId) {
          setLoading(false);
        }
      });
  }, [location.search, selectedCategoryIds.join(","), sort]);

  const handleCategoryChange = (categoryId: number) => {
    const nextIds = selectedCategoryIds.includes(categoryId)
      ? selectedCategoryIds.filter((id) => id !== categoryId)
      : [...selectedCategoryIds, categoryId];

    updateQuery(nextIds, sort);
  };

  return (
    <div>
      <FilterBar
        categories={categories}
        selectedCategoryIds={selectedCategoryIds}
        sort={sort}
        onCategoryChange={handleCategoryChange}
        onSortChange={(nextSort) => updateQuery(selectedCategoryIds, nextSort)}
        onClear={clearFilters}
      />

      {loading && <p role="status">Loading products...</p>}
      {error && <p role="alert" style={{ color: "#b91c1c", fontWeight: 700 }}>{error}</p>}
      {!loading && !error && products.length === 0 && <p>No products found.</p>}

      <section aria-label="Product list" style={gridStyle}>
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </section>
    </div>
  );
};
