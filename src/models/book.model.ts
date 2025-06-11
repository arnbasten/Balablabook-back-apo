// src/services/book.service.ts
import client from '../config/db';
import { Book } from '../types/book';

export const getAllBooks = async (count: number = 0, random: boolean = false): Promise<Book[]> => {

  let query = `SELECT * FROM "book"`;

  if (random) {
    query += ` ORDER BY RANDOM()`;
  }

  if(count > 0) {
    query += ` LIMIT $1`;
  }
  
  const books = await client.query<Book>(query, count > 0 ? [count] : []);

  return books.rows;
}

// export const createBook = async (data: Omit<Book, 'id' | 'created_at' | 'updated_at'>): Promise<Book> => {
//   const { isbn, title, description, published_year, edition, picture } = data;
//   const result = await query<Book>(
//     `INSERT INTO "book" (isbn, title, description, published_year, edition, picture)
//      VALUES ($1, $2, $3, $4, $5, $6)
//      RETURNING *`,
//     [isbn, title, description, published_year, edition, picture]
//   );
//   return result[0];
// };