// src/services/list.service.ts
import { client } from '../config/db';
import { List } from '../types/list';
export const getUserLists = async (userId: number): Promise<List[]> => {
  return client.query<List>('SELECT * FROM "list" WHERE user_id = $1', [userId]);
};
export const createList = async (name: string, userId: number): Promise<List> => {
  const result = await client.query<List>(
    `INSERT INTO "list" (name, user_id)
     VALUES ($1, $2)
     RETURNING *`,
    [name, userId]
  );
  return result[0];
};
