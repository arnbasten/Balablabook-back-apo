import 'dotenv/config';
import pg from 'pg';
export const client = new pg.Client(process.env.PG_URL);
export async function connectDB() {
    await client.connect();
    return client;
  }
