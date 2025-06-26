import { ICreateList, List } from "../types/list";
import { client } from "../config/db";
import { ListBook } from "../types/list_book";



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
    const result = await client.query<List>(
        `SELECT * FROM list
        WHERE user_id = $1`,
        [userId]
    );

    const userLists = result.rows;
 
   // TODO : Faire une boucle, qui fait une requête SQL pour chaque liste en récupérant les livres de la liste.
    // Ajouter ces livres à chaque liste correspondantes.

    for(let list of userLists) {
        const result = await client.query(
            `SELECT * FROM book as b
            LEFT JOIN list_book as lb
            ON lb.book_id = b.id
            WHERE lb.list_id = $1`,
            [list.id]
        )

       list.books = result.rows;
    } 
    
    return userLists;
}

export const fetchBooksUserList = async (userId: number, listId: number) => {

    const result = await client.query<List>(
        `SELECT * FROM list 
        WHERE id = $1 AND user_id = $2`, 
        [listId, userId]);

        const list = result.rows[0];

        const booksResult = await client.query(
            `SELECT b.* 
            FROM book AS b
            INNER JOIN list_book AS lb ON lb.book_id = b.id
            WHERE lb.list_id = $1`,
            [list.id]
        )

        list.books = booksResult.rows;
        
        return list;
}

export const isUserListExists = async (userId: number, listId: number) => {
    const result = await client.query<List>(
        `SELECT * FROM list
        WHERE id = $1
        AND user_id = $2
        `,
        [listId, userId]
    );

    const userList = result.rows[0];
    return userList;
}

export const insertBookToList = async (bookId: number, listId: number) => {
    const result =  await client.query<ListBook>(
        `INSERT INTO "list_book" (list_id, book_id)
        VALUES ($1, $2)
        RETURNING *`,
        [listId, bookId]
    )

    return result.rows[0];
}; 

export const deleteBookFromList = async (bookId: number, listId: number) => {
    const result = await client.query<ListBook>(
        `DELETE FROM "list_book" WHERE list_id = $1 AND book_id = $2`, [listId, bookId]   
    )

    return;
} 

// Supprimer une liste existe.
export const deleteListById = async (userId: number, listId: number): Promise<boolean> => {
  const result = await client.query(
    'SELECT id FROM list WHERE id = $1 AND user_id = $2',
    [listId, userId]
  );

  if (result.rowCount === 0) return false;

  await client.query('DELETE FROM list WHERE id = $1', [listId]);

  return true;
};

export const updateList = async (listData: string, listId: number) => {
    console.log(listData);
    
 const result = await client.query(
    `UPDATE list
    SET name = $1
    WHERE id = $2`, [listData, listId]
 );
 
 return result.rows[0];
}
