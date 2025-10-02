// /types/product.ts

export interface Product {
  id: number;
  name: string;
  description: string;
  rating?: number;
  time?: number;
  originalPrice: number;
  currentPrice: number;
  tags?: string[];
  image: string;
  category?: string;
  slug: string;
  featured?: boolean;
}

export interface Filter {
  name: string;
  value: string;
}

export type ProductCardVariant = "default" | "menu";

export interface ProductCardProps {
  product: Product;
  filters: Filter[];
  viewMode?: "grid" | "list";
  variant?: ProductCardVariant;
}
