// src/services/genre.service.ts
import { client } from '../config/db';
import { Genre } from '../types/genre';

export const getAllGenres = async (): Promise<Genre[]> => {
  const results = await client.query('SELECT * FROM "genre"');
  return results.rows;
};
