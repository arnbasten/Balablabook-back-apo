import { Request, Response, NextFunction } from 'express';
import * as reviewModel from '../models/review.model';
export const getReviewsForBook = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookId = parseInt(req.params.id, 10);
    if (isNaN(bookId)) {
      return res.status(400).json({ message: 'Invalid book ID' });
    }
    const reviews = await reviewModel.getBookReviews(bookId);
    res.json(reviews);
  } catch (error) {
    next(error);
  }
};