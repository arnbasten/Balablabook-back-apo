// src/controllers/book.controller.ts
import { Request, Response, NextFunction } from 'express';
import { getAllBooks, findBookById } from '../models/book.model';


export const getBooks = async (req: Request, res: Response) => {
  // /books?count=&order=random&searchTerm=X
  const order = req.query.order as string;
  const count = parseInt(req.query.count as string) || 10;
  const searchTerm = req.query.searchTerm as string || '';
  const books = await getAllBooks(count, order === 'random', searchTerm);
  console.log(books);
  res.status(200).json({
    books,
  });
};
export const getBookById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookId = parseInt(req.params.id, 10);
    const book = await findBookById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    next(error);
  }
};
export const updateReadingStatus = async (req: Request, res: Response, next: NextFunction) => {
    // TODO: updateReadingStatus...
}


// index.ts => point d'entré de l'application qui appelle notre router
// routes.ts => routes de l'application
// appelle les méthodes  de controller
// les méthodes de controller appelent des models pour faire des requêtes à la base de données, font des traitements et renvoient des réponses
// les réponses sont au format JSON
