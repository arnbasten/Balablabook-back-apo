import { Request, Response } from 'express';

export const getLoggedInUserData = (req: Request, res: Response): void => {
  const user = req.user;

  res.status(200).json(
    user
  );
};