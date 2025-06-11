// src/services/book.service.ts
import { query } from '../utils/query';
import { Book } from '../types/book';

export const getAllBooks = async (): Promise<Book[]> => {
  return query<Book>('SELECT * FROM "book"');
};

export const createBook = async (data: Omit<Book, 'id' | 'created_at' | 'updated_at'>): Promise<Book> => {
  const { isbn, title, description, published_year, edition, picture } = data;
  const result = await query<Book>(
    `INSERT INTO "book" (isbn, title, description, published_year, edition, picture)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [isbn, title, description, published_year, edition, picture]
  );
  return result[0];
};