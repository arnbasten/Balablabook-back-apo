import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { getUserByEmail } from '../models/user.model';
import dotenv from 'dotenv';
dotenv.config();
import { AuthPayload } from '../controllers/auth.controller';

const JWT_SECRET : jwt.PublicKey = process.env.JWT_SECRET!;

export const isAuthenticated = (req: Request, res: Response, next: NextFunction) => {

  // get jwt from request header
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    res.status(401).json({ message: 'User not logged in' });
    return;
  }

  // verify jwt
  jwt.verify(token, JWT_SECRET, async (err, decoded) => {
    if (err) {
      res.status(401).json({ message: 'Invalid token' });
      return;
    }

    if(!decoded) {
      res.status(401).json({ message: 'Invalid token' });
      return;
    }

    const { email } = decoded as AuthPayload;

    // attach user info to request object
    const user = await getUserByEmail(email);

    if (!user) {
      res.status(401).json({ message: 'User not found' });
      return;
    }
    req.user = user;

    next();
  });
}