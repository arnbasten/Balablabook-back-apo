// src/types/book.d.ts
export interface Book {
  id: number;
  isbn: string;
  title: string;
  description: string;
  published_year: string;
  edition: string;
  picture: string | null;
  created_at: string;
  updated_at: string;
  total_count?: string
}