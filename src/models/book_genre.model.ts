// src/services/book_genre.service.ts
import { client } from '../config/db';
import { BookGenre } from '../types/book_genre';
export const linkBookToGenre = async (bookId: number, genreId: number): Promise<BookGenre> => {
  const result = await client.query<BookGenre>(
    `INSERT INTO "book_genre" (book_id, genre_id)
     VALUES ($1, $2)
     RETURNING *`,
    [bookId, genreId]
  );
  return result[0];
};