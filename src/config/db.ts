import 'dotenv/config';
import pg from 'pg';

// create a client
export const client = new pg.Client(process.env.PG_URL);
await client.connect();
