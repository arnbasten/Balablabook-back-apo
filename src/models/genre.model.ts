// src/services/genre.service.ts
import { client } from '../config/db';
import { Genre } from '../types/genre';
export const getAllGenres = async (): Promise<Genre[]> => {
  return client.query<Genre>('SELECT * FROM "genre"');
};
export const createGenre = async (label: string): Promise<Genre> => {
  const result = await client.query<Genre>(
    `INSERT INTO "genre" (label)
     VALUES ($1)
     RETURNING *`,
    [label]
  );
  return result[0];
};
