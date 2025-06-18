import { UserToCreate, User } from '../types/user';
import { client } from '../config/db';
import argon2 from 'argon2';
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

// modifier mes informations

export const updateUserById = async (
  userId: number,
  fields: { pseudo?: string, email?: string, password?: string}
)=> { const updates = [];
  const values = [];
  let i = 1;

  for (const [key, value] of Object.entries(fields)) {
    if (value !== undefined) {
      updates.push(`${key} = $${i}`);
      if (key === 'password') {
        // Si on met à jour le mot de passe, on peut le hasher ici
        const hashedPassword = await argon2.hash(value);
        values.push(hashedPassword);
      } else {
        values.push(value);
      }
      
      i++;
    }
  }

  if (updates.length === 0) return null;

  values.push(userId); // dernier paramètre : WHERE id = $n
  const query = `UPDATE "user" SET ${updates.join(', ')} WHERE id = $${i} RETURNING id, email, pseudo, password`;
console.log("query", query);
  const result = await client.query(query, values);
  return result.rows[0];
};
