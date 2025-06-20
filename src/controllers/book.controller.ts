// src/controllers/book.controller.ts
import { Request, Response, NextFunction } from 'express';
import { getAllBooks, findBookById, countAllBooks} from '../models/book.model';

export const getBooks = async (req: Request, res: Response, next: NextFunction) => {
  try {
  // /books?count=&order=random&searchTerm=X&limit=10&offset=10
    const order = req.query.order as string;
    const count = parseInt(req.query.count as string) || 10;
    const searchTerm = req.query.searchTerm as string || '';
    // pagination
    const page = parseInt(req.query.page as string) || 1;
    const offset = (page - 1) * count;
    // console.log(offset);
    
    const books = await getAllBooks(offset, count, order === 'random', searchTerm);
    console.log(books);
    res.status(200).json({
      itemsPerPage: count,
      page,
      totalItems: Number(books[0]?.total_count),
      maxPage: Math.ceil(Number(books[0]?.total_count) / count),
      books,

    });
    
  } catch (error) {
    console.error('Error fetching books:', error);
    next(error);
  }
};

export const getBookById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookId = parseInt(req.params.bookId, 10);
    const book = await findBookById(bookId);
    console.log(bookId);
    
    if (!book) {
      res.status(404).json({ message: 'Book not found' });
    }
    res.json(book);
  } catch (error) {
    next(error);
  }
};

export const getBookByTitle = async (req: Request, res: Response, next: NextFunction) => {

} 
