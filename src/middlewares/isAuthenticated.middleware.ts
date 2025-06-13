import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { getUserByEmail } from '../models/user.model';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

export const isAuthenticated = (req, res, next) => {

  // get jwt from request header
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'User not logged in' });
  }

  // verify jwt
  jwt.verify(token, JWT_SECRET, async (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid token' });
    }

    // attach user info to request object
    const user = await getUserByEmail(decoded.email);

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }
    console.log(user);
    req.user = user;

    next();
  });

}