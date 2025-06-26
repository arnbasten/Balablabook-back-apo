import { Request, Response, NextFunction } from 'express';
import { createList, fetchUserLists, isUserListExists, insertBookToList, deleteBookFromList, fetchBooksUserList, updateList} from '../models/list.model';
import { findBookById } from '../models/book.model';
import { isBookAlreadyInList } from '../models/listBook.model';
import { deleteListById } from '../models/list.model';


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

export const getBooksList = async (req: Request, res: Response, next: NextFunction) => {
  const listId = parseInt(req.params.listId, 10);
  try {
        const userList = await fetchBooksUserList(req.user.id, listId);

        if(userList) {
            res.status(200).json(userList);
            return;
        }

        res.status(404).json("No list found for user");

  } catch (error) {
      console.error('Erreur côté serveur :', error);
    res.status(500).json({ message: "Erreur interne", error });
    return;
  }

}


export const addBookToList = async (req: Request, res: Response) => {
  const listId = parseInt(req.params.listId, 10);
  const { bookId } = req.body;

  if (!bookId || isNaN(listId)) {
    res.status(400).json({ message: "Paramètres invalides" });
    return
  }

  try {
    // Vérifie si la liste existe
    const listCheck = await isUserListExists(req.user.id, listId);
   
    if(!listCheck) {
        res.status(404).json({ message: "Liste non trouvée" });
        return
    }

    const bookCheck = await findBookById(bookId);

    
    if(!bookCheck) {
        res.status(404).json({ message: "Livre non trouvé" }); 
        return
    }

    // Vérifie doublon
    const duplicate = await isBookAlreadyInList(bookId, listId);
    if(duplicate) {
        res.status(409).json({ message: "Ce livre est déjà dans la liste" });
        return;
    }
    
    // Ajoute le livre à la liste
    const insertedBook = await insertBookToList(bookId, listId);

    res.status(201).json(insertedBook);
    return;

  } catch (error) {
    console.error('Erreur côté serveur :', error);
    res.status(500).json({ message: "Erreur interne", error });
    return;
  }
}

  //supprime un livre à la liste
  export const dropBookFromList = async (req: Request, res: Response) => {
    const listId = parseInt(req.params.listId, 10);
    const { bookId } = req.body; //body;
    
    if (!bookId || isNaN(listId)) {
    res.status(400).json({ message: "Paramètres invalides" });
    return
  }
    try {
      
    const dropedBook = await deleteBookFromList(bookId, listId);

    res.status(204).send();
    return;

  } catch (error) {
    console.error('Erreur côté serveur :', error);
    res.status(500).json({ message: "Erreur interne", error });
    return;
  } 
};

// Modifier le nom d'une liste
export const editList = async (req: Request, res: Response) => {
    const listId = parseInt(req.params.listId, 10);    
    const { name } = req.body;
    
// TODO: CONTINUER ICI 
    try {
      const updatedList = await updateList(name, listId);
      res.status(200).json(updatedList);
    } catch (error) {
      res.status(500).json({ message: "Erreur interne", error });
    }

}

// Supprimer une liste existe
export const deleteList = async (req: Request, res: Response) => {
  const listId = parseInt(req.params.listId, 10);

// J'ai remplacer if (isNaN(listId)) par (!listId)

  if (!listId) {
    res.status(400).json({ message: 'ID de liste invalide' });
    return;
  }

  try {
    const deleted = await deleteListById(req.user.id, listId);

    if (!deleted) {
      res.status(404).json({ message: 'Liste non trouvée ou non accessible' });
      return;
    }

    res.status(200).json({ message: 'Liste supprimée avec succès' });
  } catch (error) {
    console.error('Erreur lors de la suppression de la liste :', error);
    res.status(500).json({ message: 'Erreur interne du serveur' });
    return;
  }
};




