// src/models/book.model.ts
import { client } from '../config/db';
import { Book } from '../types/book';


export const getAllBooks = async (count: number = 0, random: boolean = false, searchTerm: string): Promise<Book[]> => {
  let query = `SELECT * FROM "book"`;
  if(searchTerm) {
    // TODO  : faire une requête préparée comme pour le LIMIT
    query += ` WHERE title ILIKE '%${searchTerm}%'`; 
  }
  if (random) {
    query += ` ORDER BY RANDOM()`;
  }
  if(count > 0) {
    query += ` LIMIT $1`;
  }

  console.log(query);

  const books = await client.query<Book>(query, count > 0 ? [count] : []);
  return books.rows;
}
// export const createBook = async (data: Omit<Book, 'id' | 'created_at' | 'updated_at'>): Promise<Book> => {
//   const { isbn, title, description, published_year, edition, picture } = data;
//   const result = await client.query<Book>(
//     `INSERT INTO "book" (isbn, title, description, published_year, edition, picture)
//      VALUES ($1, $2, $3, $4, $5, $6)
//      RETURNING *`,
//     [isbn, title, description, published_year, edition, picture]
//   );
//   return result[0];
// };
export const findBookById = async (id: number): Promise<Book | null> => {
    const result = await client.query<Book>('SELECT * FROM "book" WHERE id = $1', [id]);
    return result.rows[0] || null;
};
// export const getRandomBooks = async (count: number): Promise<Book[]> => {
//   return client.query<Book>(
//     `SELECT * FROM "book"
//      ORDER BY RANDOM()
//      LIMIT $1`,
//     [count]
//   );

// };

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