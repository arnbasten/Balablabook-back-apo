// src/services/list.service.ts
import { query } from '../utils/query';
import { List } from '../types/list';

export const getUserLists = async (userId: number): Promise<List[]> => {
  return query<List>('SELECT * FROM "list" WHERE user_id = $1', [userId]);
};

export const createList = async (name: string, userId: number): Promise<List> => {
  const result = await query<List>(
    `INSERT INTO "list" (name, user_id)
     VALUES ($1, $2)
     RETURNING *`,
    [name, userId]
  );
  return result[0];
};

