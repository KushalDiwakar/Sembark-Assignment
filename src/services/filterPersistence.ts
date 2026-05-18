import { SortOption } from "../types";

export interface PersistedFilters {
  categoryIds: number[];
  sort: SortOption;
}

const FILTER_STORAGE_KEY = "sembark-product-filters";
const VALID_SORTS: SortOption[] = ["", "price-asc", "price-desc", "title-asc", "title-desc"];

const emptyFilters = (): PersistedFilters => ({ categoryIds: [], sort: "" });

const normalizeFilters = (filters: Partial<PersistedFilters>): PersistedFilters => {
  const categoryIds = Array.isArray(filters.categoryIds)
    ? Array.from(
        new Set(
          filters.categoryIds
            .map(Number)
            .filter((id) => Number.isInteger(id) && id > 0)
        )
      )
    : [];

  const sort = VALID_SORTS.includes(filters.sort as SortOption) ? (filters.sort as SortOption) : "";

  return { categoryIds, sort };
};

export const filtersToSearch = (filters: PersistedFilters): string => {
  const { categoryIds, sort } = normalizeFilters(filters);
  const params = new URLSearchParams();

  categoryIds.forEach((id) => params.append("category", String(id)));
  if (sort) params.set("sort", sort);

  const queryString = params.toString();
  return queryString ? `?${queryString}` : "";
};

export const searchToFilters = (search: string): PersistedFilters => {
  const params = new URLSearchParams(search);

  return normalizeFilters({
    categoryIds: params.getAll("category").map(Number),
    sort: (params.get("sort") || "") as SortOption
  });
};

export const hasFilters = (filters: PersistedFilters): boolean => {
  return filters.categoryIds.length > 0 || Boolean(filters.sort);
};

export const saveFilters = (filters: PersistedFilters): void => {
  try {
    const normalized = normalizeFilters(filters);

    if (!hasFilters(normalized)) {
      localStorage.removeItem(FILTER_STORAGE_KEY);
      return;
    }

    localStorage.setItem(FILTER_STORAGE_KEY, JSON.stringify(normalized));
  } catch {
    // Ignore storage errors in private mode or restricted browsers.
  }
};

export const loadFilters = (): PersistedFilters => {
  try {
    const saved = localStorage.getItem(FILTER_STORAGE_KEY);
    if (!saved) return emptyFilters();

    return normalizeFilters(JSON.parse(saved) as Partial<PersistedFilters>);
  } catch {
    return emptyFilters();
  }
};

export const clearSavedFilters = (): void => {
  try {
    localStorage.removeItem(FILTER_STORAGE_KEY);
  } catch {
    // Ignore storage errors in private mode or restricted browsers.
  }
};
