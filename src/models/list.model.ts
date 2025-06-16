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

// export const fetchUserLists = async (listsData: ):Promise<UserList> => {
//     const {user_id} = listsData;
//     const result = await client.query<List>(
        
//         `SELECT * FROM book
//         JOIN 
//         list_book ON book.id = list_book.book_id
//         JOIN 
//         list ON list_book.list_id = list.id
//         JOIN 
//         user ON list.user_id = user.id
//         WHERE 
//         user.id = $1
//         AND list.id = $1`


//         ` SELECT id FROM user WHERE email = ?;  -- ou WHERE pseudo = ? `

//         `SELECT id FROM list WHERE user_id = ? AND name = ?;` 
        

//           const result = await client.query<defineUserId>(
//             ` "userId" (user_id)
//              VALUES ($1)
//              RETURNING *`,
//             [user_id]
        
//             /*Fonction 1 : Récupérer l'id d’un utilisateur via son email*/

// CREATE OR REPLACE FUNCTION get_user_id(user_email VARCHAR)
// RETURNS INT AS $$
// DECLARE
//     uid INT;
// BEGIN
//     SELECT id INTO uid FROM "user" WHERE email = user_email;
//     RETURN uid;
// END;
// $$ LANGUAGE plpgsql;




// /*Fonction 2 : Récupérer l'id d’une liste via user_id et list_name*/

// CREATE OR REPLACE FUNCTION get_list_id(user_id, listname)
// RETURNS INT AS $$
// DECLARE
//     list_id;
// BEGIN
//     SELECT id INTO list_id FROM list WHERE user_id = user_id AND name = listname;
//     RETURN lst_id;
// END;
// $$ LANGUAGE plpgsql;
//     )*/
// }

// };

