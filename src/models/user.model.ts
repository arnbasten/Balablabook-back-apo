import { client } from '../config/db';
import { User } from '../types/user';

export const getUserById = async (id: number): Promise<User | null> => {
  const result = await client.query<User>('SELECT * FROM "user" WHERE id = $1', [id]);
  return result.rows[0] || null;
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const result = await client.query<User>('SELECT * FROM "user" WHERE email = $1', [email]);
  return result.rows[0] || null;
};

export const createUser = async (userData: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> => {
  const { lastname, firstname, email, password, pseudo } = userData;
  const result = await client.query<User>(
    `INSERT INTO "user" (lastname, firstname, email, password, pseudo)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [lastname, firstname, email, password, pseudo]
  );
  return result.rows[0];
};
