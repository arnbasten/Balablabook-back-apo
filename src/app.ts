import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import ApiRouter from './routes/index';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
  res.send('Hello, welcome to the Book API!');
});

app.use('/api', ApiRouter);

export default app;

