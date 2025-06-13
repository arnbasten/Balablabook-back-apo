import { UserToCreate, User } from '../types/user';
import { client } from '../config/db';

// export const getUserById = async (id: number): Promise<User | null> => {
//   const result = await query<User>('SELECT * FROM "user" WHERE id = $1', [id]);
//   return result[0] || null;
// };

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const result = await client.query<User>('SELECT * FROM "user" WHERE email = $1', [email]);
  return result.rows[0] || null;
};

export const createUser = async (userData: UserToCreate): Promise<User> => {
  const { lastname, firstname, email, password, pseudo } = userData;
  const result = await client.query<User>(
    `INSERT INTO "user" (lastname, firstname, email, password, pseudo)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [lastname, firstname, email, password, pseudo]
  );
  return result.rows[0];
};