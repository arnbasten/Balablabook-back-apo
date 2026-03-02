import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import router from './routes';
import cors from 'cors';

const app = express()

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173',   // l’URL de ton front
  methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
})); // todo: restrict to specific origins in production

app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', './src/views');

app.get('/', (_req, res) => { 
  res.render('api-home');
});

// API routes
app.use('/api', router); // access to them via /api/...



export default app;

