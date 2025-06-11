import express from 'express';
import dotenv from 'dotenv';
import router from './routes';
dotenv.config();
const app = express();
app.use(express.json());
app.use('/api', router); // access to them is granted via /api/...
app.get('/', (_req, res) => {
  res.send('Hello world!');
});
export default app;

