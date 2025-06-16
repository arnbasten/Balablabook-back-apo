import { Request, Response, NextFunction } from 'express';
import { createList } from '../models/list.model';
import { fetchUserLists } from '../models/list.model';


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
    try {
        const userLists = await fetchUserLists(req.user.id)

        if(userLists) {
            res.status(200).json(userLists);
            return;
        }

        res.status(404).json("No list found for user");

    } catch(e)  {
        console.log("ERREUR");
    }
}
// récupération des listes d'un user
// récupérer la liste user
// récupérer les livres rattachés à ce user






