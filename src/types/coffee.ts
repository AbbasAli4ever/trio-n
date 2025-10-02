// types/coffee.ts

export type ViewMode = "grid" | "list" | "compact";

export interface Product {
  id: number;
  name: string;
  description: string;
  rating: number;
  time: number;
  originalPrice: number;
  currentPrice: number;
  tags: string[];
  image: string;
  featured?: boolean;
  category: string;
  slug: string;
}

export interface Filter {
  name: string;
  value: string;
}

export interface Category {
  name: string;
  image: string;
}
