import { Router } from 'express';
import * as bookController from '../controllers/book.controller';

import { getReviewsForBook } from '../controllers/review.controller';
const bookRouter = Router();
// GET /books?order=random&count=6
bookRouter.get('/books', bookController.getBooks);
// GET /book/:id
// router.get('/book/:id', getBookById);
// // GET /book/:id/reviews
// router.get('/book/:id/reviews', getReviewsForBook);
export default bookRouter;