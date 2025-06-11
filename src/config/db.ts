import dotenv from 'dotenv';
dotenv.config();

import pg from 'pg';

const client = new pg.Client(process.env.PG_URL);

await client.connect();

export default client;