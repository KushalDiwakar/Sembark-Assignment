import { Category, Product, SortOption } from "../types";

// Assignment reference URL: https://fakeapi.platzi.com
// The official Platzi Fake Store REST documentation uses this JSON API host for requests.
// const PLATZI_FAKE_API_URL = "https://fakeapi.platzi.com";
const API_BASE_URL = "https://api.escuelajs.co/api/v1";

export interface ProductFilters {
  categoryIds: number[];
  sort: SortOption;
}

// export const getPlatziFakeApiUrl = (): string => PLATZI_FAKE_API_URL;

const normalizeImage = (images: string[] | undefined): string[] => {
  const fallback = "https://placehold.co/600x400?text=Product";
  if (!images || images.length === 0) return [fallback];
  const cleanedImages = images.map((image) => image.replace(/[\[\]"]/g, "")).filter(Boolean);
  return cleanedImages.length ? cleanedImages : [fallback];
};

const normalizeProduct = (product: Product): Product => ({
  ...product,
  images: normalizeImage(product.images)
});

export const getCategories = async (): Promise<Category[]> => {
  const response = await fetch(`${API_BASE_URL}/categories`);
  if (!response.ok) throw new Error("Unable to load categories");
  return response.json();
};

export const getProducts = async ({ categoryIds, sort }: ProductFilters): Promise<Product[]> => {
  const categoryQueries = categoryIds.length > 0 ? categoryIds : [undefined];

  const responses = await Promise.all(
    categoryQueries.map(async (categoryId) => {
      const params = new URLSearchParams();
      params.set("offset", "0");
      params.set("limit", "50");
      if (categoryId) params.set("categoryId", String(categoryId));

      const response = await fetch(`${API_BASE_URL}/products?${params.toString()}`);
      if (!response.ok) throw new Error("Unable to load products");
      return response.json() as Promise<Product[]>;
    })
  );

  const unique = new Map<number, Product>();
  responses.flat().forEach((product) => unique.set(product.id, normalizeProduct(product)));
  const products = Array.from(unique.values());

  if (sort === "price-asc") return products.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") return products.sort((a, b) => b.price - a.price);
  if (sort === "title-asc") return products.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "title-desc") return products.sort((a, b) => b.title.localeCompare(a.title));

  return products;
};

export const getProductById = async (id: string): Promise<Product> => {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);
  if (!response.ok) throw new Error("Unable to load product details");
  const product = await response.json();
  return normalizeProduct(product);
};
