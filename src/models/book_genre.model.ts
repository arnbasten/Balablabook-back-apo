// src/services/book_genre.service.ts
import { query } from '../utils/query';
import { BookGenre } from '../types/book_genre';

export const linkBookToGenre = async (bookId: number, genreId: number): Promise<BookGenre> => {
  const result = await query<BookGenre>(
    `INSERT INTO "book_genre" (book_id, genre_id)
     VALUES ($1, $2)
     RETURNING *`,
    [bookId, genreId]
  );
  return result[0];
};
