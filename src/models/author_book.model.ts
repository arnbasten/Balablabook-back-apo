// src/services/author_book.service.ts
import { client } from '../config/db';
import { AuthorBook } from '../types/author_book';
export const linkAuthorToBook = async (authorId: number, bookId: number): Promise<AuthorBook> => {
  const result = await client.query<AuthorBook>(
    `INSERT INTO "author_book" (author_id, book_id)
     VALUES ($1, $2)
     RETURNING *`,
    [authorId, bookId]
  );
  return result[0];
};
