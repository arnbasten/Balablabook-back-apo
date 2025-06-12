// src/services/genre.service.ts
import { client } from '../config/db';
import { Genre } from '../types/genre';

export const getAllGenres = async (): Promise<Genre[]> => {
  return client.query<Genre>('SELECT * FROM "genre"');
};
