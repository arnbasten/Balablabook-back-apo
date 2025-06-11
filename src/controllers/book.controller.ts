import { Request, Response } from 'express';

export const getBooks = async (req: Request, res: Response) => {
  // TODO: Return books, with support for order=random&count=6
};

export const getBookById = async (req: Request, res: Response) => {
  // TODO: Return a single book by ID
};

export const updateReadingStatus = async (req: Request, res: Response) => {
  // TODO: Update reading status of a book in a list (e.g., "toRead", "read")
};

