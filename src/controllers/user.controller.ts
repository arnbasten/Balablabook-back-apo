import { Request, Response } from 'express';
import { updateUserById } from '../models/user.model';

export const getLoggedInUserData = (req: Request, res: Response): void => {
  const user = req.user;

  res.status(200).json(
    user
  );
};

// Modifier mes informations

export const updateUser = async (req: Request, res: Response): Promise<void> => {
  const userId = req.user.id;
  const { pseudo, email, password } = req.body;

  if (!pseudo && !email && !password) {
    //return res.status(400).json({ message: 'Aucune donnée à mettre à jour' });
  }

  try {
    const updatedUser = await updateUserById(userId, { pseudo, email,password });

    /*return res.status(200).json({
      message: 'Informations mises à jour avec succès',
      user: updatedUser
    });*/
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l’utilisateur :', error);
    //return res.status(500).json({ message: 'Erreur serveur' });
  }
};

