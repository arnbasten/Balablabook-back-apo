// src/services/author.service.ts
import { client } from '../config/db';
import { Author } from '../types/author';
export const getAllAuthors = async (): Promise<Author[]> => {
  const result = await client.query('SELECT * FROM "author"');
  return result.rows;
};
export const createAuthor = async (author: Omit<Author, 'id' | 'created_at' | 'updated_at'>): Promise<Author> => {
  const { firstname, lastname } = author;
  const result = await client.query<Author>(
    `INSERT INTO "author" (firstname, lastname)
     VALUES ($1, $2)
     RETURNING *`,
    [firstname, lastname]
  );
  return result.rows[0];
};