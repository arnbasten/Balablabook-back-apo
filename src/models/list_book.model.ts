// src/services/list_book.service.ts
import { client } from '../utils/client.client.query';
import { ListBook } from '../types/list_book';
export const addBookToList = async (listId: number, bookId: number, statut: string): Promise<ListBook> => {
  const result = await client.query<ListBook>(
    `INSERT INTO "list_book" (list_id, book_id, statut)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [listId, bookId, statut]
  );
  return result[0];
};

