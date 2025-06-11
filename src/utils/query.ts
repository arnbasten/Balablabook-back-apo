utils/query.ts://// src/utils/query.ts
utils/query.ts://import pool from '../config/db';
utils/query.ts://
utils/query.ts://export const query = async <T = any>(text: string, params?: any[]): Promise<T[]> => {
utils/query.ts://  const client = await pool.connect();
utils/query.ts://  try {
utils/query.ts://    const res = await client.query<T>(text, params);
utils/query.ts://    return res.rows;
utils/query.ts://  } finally {
utils/query.ts://    client.release();
utils/query.ts://  }
utils/query.ts://};
utils/query.ts://
