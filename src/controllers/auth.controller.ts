import { Request, Response } from 'express';
import { createUser, getUserByEmail } from '../models/user.model';
import argon2 from 'argon2';
import jwt, {JwtPayload} from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
// import { User } from '../types/user';

export interface AuthPayload extends JwtPayload {
  userId: number;
  email: string;
}

const JWT_SECRET = process.env.JWT_SECRET!;

export const register = async (req: Request, res: Response) => {
  const { email, password, firstname, lastname, pseudo } = req.body;

  if( !email || !password || !firstname || !lastname || !pseudo) {
    res.status(400).json({ message: 'All fields are required.' });
  }

  const userExists = await getUserByEmail(email);

  if( userExists ) {
    res.status(409).json({ message: 'User already exists.' });
  }

  try {
    const hashedPassword = await argon2.hash(password);
    const newUser = await createUser({
      email,
      password: hashedPassword,
      firstname,
      lastname,
      pseudo
    });

    res.status(201).json({
      email: newUser.email,
      firstname: newUser.firstname,
      lastname: newUser.lastname,
      pseudo: newUser.pseudo,
      id: newUser.id
    });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
console.log("email", email);
console.log("password", password);

  if (!email || !password) {
    res.status(400).json({ message: 'Email and password required.' });
  }

  try {
    const user = await getUserByEmail(email);
console.log("user", user);
    if (!user || !(await argon2.verify(user.password, password))) {
        
      res.status(401).json({ message: 'Invalid credentials.' });
      return
    }

    if(!user) {
      res.status(401).json({ message: 'Invalid credentials.' });
      return 
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email } as AuthPayload,
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.status(200).json({ token });
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};
