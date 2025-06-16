import { Request, Response, NextFunction } from 'express';
import { createList } from '../models/list.model';

export const createUserList = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const {name} = req.body;

        if (!name) {
            res.status(400).json({error: "Missing body parameter: 'name'"});
        }
        
        const newList = await createList({name, user_id: req.user.id});

        res.status(201).json(newList);
    } 

    catch(e) {
        console.log("ERREUR")
    }
}

export const getUserList = async (req: Request, res: Response, next: NextFunction) => {
    // TODO
    console.log(`récupération des listes de l'utilisateur connecté`);
}






