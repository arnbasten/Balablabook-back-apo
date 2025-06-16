import { ICreateList, List } from "../types/list";
import { client } from "../config/db";
import { addBookToList } from "../controllers/addBookToList";

export const createList = async (listData: ICreateList):Promise<List> => {
    const { name, user_id } = listData;
    const result = await client.query<List>(
        `INSERT INTO list (name, user_id )
        VALUES ($1,$2)
        RETURNING *`,
        [name, user_id]
    );
    return result.rows[0];
}

export const fetchUserLists = async (userId: number) => {
    // Récupérer des listes dans la base de donnée liées à un utilisateur
    const result = await client.query<List[]>(
        `SELECT * FROM list
        WHERE user_id = $1`,
        [userId]
    );

    const userLists = result.rows;

    // TODO : Faire une boucle, qui fait une requête SQL pour chaque liste en récupérant les livres de la liste.
    // Ajouter ces livres à chaque liste correspondantes.
}   


