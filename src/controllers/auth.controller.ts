// import { Request, Response } from 'express';
// import argon2 from 'argon2';
// import jwt from 'jsonwebtoken';
// import { getUserByEmail, createUser } from '../models/user.model';
// import { User } from '../types/user';

// const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// export const register = async (req: Request, res: Response) => {
//   const { firstname, lastname, email, password, pseudo } = req.body;

//   if (!firstname || !lastname || !email || !password || !pseudo) {
//     return res.status(400).json({ message: 'Missing required fields.' });
//   }

//   try {
//     const hashedPassword = await argon2.hash(password);

//     const newUser = await createUser({
//       firstname,
//       lastname,
//       email,
//       password: hashedPassword,
//       pseudo,
//     });

//     const { password: _, ...userWithoutPassword } = newUser;
//     return res.status(201).json(userWithoutPassword);

//   } catch (error: any) {
//         // this error code indicates that the email is already in use
//         // we could've as well used find user by email?
//     if (error.code === '23505' && error.detail?.includes('email')) {
//       return res.status(409).json({ message: 'User with this email already exists.' });
//     }

//     console.error('Error registering user:', error);
//     return res.status(500).json({ message: 'Server error.' });
//   }
// };

// export const login = async (req: Request, res: Response) => {
//   const { email, password } = req.body;

//   if (!email || !password) {
//     return res.status(400).json({ message: 'Email and password required.' });
//   }

//   try {
//     const user = await getUserByEmail(email);

//     if (!user || !(await argon2.verify(user.password, password))) {
//       return res.status(401).json({ message: 'Invalid credentials.' });
//     }

//     const token = jwt.sign(
//       { userId: user.id, email: user.email },
//       JWT_SECRET,
//       { expiresIn: '1h' }
//     );

//     return res.status(200).json({ token });
//   } catch (error) {
//     console.error('Error logging in:', error);
//     return res.status(500).json({ message: 'Server error.' });
//   }
// };
