import { Router } from 'express';
const router = Router();
import * as bookController from '../controllers/book.controller';
import * as reviewController from '../controllers/review.controller';

// GET /books?order=random&count=6
router.get('/books',  bookController.getBooks );

// GET /book/:id
router.get('/book/:id',  bookController.getBookById );

// GET /book/:id/reviews
router.get('/book/:id/reviews',  reviewController.getReviewsForBook );

export default router;