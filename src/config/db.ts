import dotenv from 'dotenv';
import pg from 'pg';
dotenv.config(); // bring .env
// create a client
export const client = new pg.Client(process.env.PG_URL);
await client.connect();
