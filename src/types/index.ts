export interface Category {
  id: number;
  name: string;
  image?: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  images: string[];
  category: Category;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SortOption = "" | "price-asc" | "price-desc" | "title-asc" | "title-desc";
