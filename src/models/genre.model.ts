// src/services/genre.service.ts
import { query } from '../utils/query';
import { Genre } from '../types/genre';

export const getAllGenres = async (): Promise<Genre[]> => {
  return query<Genre>('SELECT * FROM "genre"');
};

export const createGenre = async (label: string): Promise<Genre> => {
  const result = await query<Genre>(
    `INSERT INTO "genre" (label)
     VALUES ($1)
     RETURNING *`,
    [label]
  );
  return result[0];
};

