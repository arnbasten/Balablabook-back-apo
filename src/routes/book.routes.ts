import { Router } from 'express';
import { getBooks, getBookById } from '../controllers/book.controller';
import { getReviewsForBook } from '../controllers/review.controller';
const router = Router();
// GET /books?order=random&count=6
router.get('/books', getBooks);
// GET /book/:id
router.get('/book/:id', getBookById);
// GET /book/:id/reviews
router.get('/book/:id/reviews', getReviewsForBook);
export default router;