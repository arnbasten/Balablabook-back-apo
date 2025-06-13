import { Request, Response } from 'express';
import { client } from '../config/db';

export const addBookToList = async (req: Request, res: Response) => {
  const listId = parseInt(req.params.listId, 10);
  const { bookId, statut } = req.body;

  if (!bookId || isNaN(listId)) {
    return res.status(400).json({ message: "Paramètres invalides" });
  }

  try {
    // Vérifie si la liste existe
    const listCheck = await client.query('SELECT id FROM list WHERE id = $1', [listId]);
    if (listCheck.rowCount === 0) {
      return res.status(404).json({ message: "Liste non trouvée" });
    }

    // Vérifie si le livre existe
    const bookCheck = await client.query('SELECT id FROM book WHERE id = $1', [bookId]);
    if (bookCheck.rowCount === 0) {
      return res.status(404).json({ message: "Livre non trouvé" });
    }

    // Vérifie doublon
    const duplicate = await client.query(
      'SELECT * FROM list_book WHERE list_id = $1 AND book_id = $2',
      [listId, bookId]
    );
    if (duplicate.rowCount > 0) {
      return res.status(409).json({ message: "Ce livre est déjà dans la liste" });
    }

    // Ajoute le livre à la liste
    const insert = await client.query<ListBook>(
        `INSERT INTO "list_book" (list_id, book_id, statut)
        VALUES ($1, $2, $3)
        RETURNING *`,
        [listId, bookId, statut]
    );

    return res.status(201).json({
      message: "Livre ajouté avec succès ",
      data: insert.rows[0],
    });

  } catch (error) {
    console.error('Erreur côté serveur :', error);
    return res.status(500).json({ message: "Erreur interne", error });
  }
};