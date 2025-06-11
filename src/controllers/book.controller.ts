import { Request, Response } from 'express';
import { getAllBooks } from '../models/book.model';

//
export const getBooks = async (req: Request, res: Response) => {
  // TODO: Return books, with support for 
  
  // /books?order=random&count=6
  const order = req.query.order as string;
  const count = parseInt(req.query.count as string) || 10;

  const books = await getAllBooks(count, order === 'random');
  console.log(books);

  res.status(200).json({
    books, 
  });
};

export const getBookById = async (req: Request, res: Response) => {
  // TODO: Return a single book by ID
};

export const updateReadingStatus = async (req: Request, res: Response) => {
  // TODO: Update reading status of a book in a list (e.g., "toRead", "read")
};


// index.ts => point d'entré de l'application qui appelle notre router
// routes.ts => routes de l'application
// appelle les méthodes  de controller
// les méthodes de controller appelent des models pour faire des requêtes à la base de données, font des traitements et renvoient des réponses
// les réponses sont au format JSON
