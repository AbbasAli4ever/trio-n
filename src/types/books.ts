// /types/books.ts

export type Genre = "All" | "Mystery" | "Romance" | "Horror" | "Crime" | "Comedy";

// Core fields every book has in the wall
export interface BookCore {
  id: string;
  cover: string;
  title: string;
  author: string;
  genre: Genre;
}

// Optional metadata for the detail dialog / PDP
export interface BookMeta {
  price?: number;
  isbn?: string;
  publisher?: string;
  format?: string;
  pages?: number;
  language?: string;
  sku?: string;
  categories?: string[]; // e.g. ["Fiction", "Thriller"]
  tags?: string[];       // e.g. ["bestseller", "new"]
}

export type Book = BookCore & BookMeta;

export const genres: Genre[] = ["All", "Mystery", "Romance", "Horror", "Crime", "Comedy"];
