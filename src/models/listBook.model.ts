// src/models/book.model.ts
import { client } from '../config/db';
import { ListBook } from '../types/list_book';


export const isBookAlreadyInList = async (bookId: number, listId: number) : Promise<ListBook> => {
   const result = await client.query(
      'SELECT * FROM list_book WHERE list_id = $1 AND book_id = $2',
      [listId, bookId]
    );

    return result.rows[0];
}