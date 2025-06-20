import { Router } from 'express';

import * as bookController from '../controllers/book.controller';

const bookRouter = Router();

// GET /books?order=random&count=6&searchTerm=toto&limit=10&offset=10
bookRouter.get('/books', bookController.getBooks);

// GET details book
bookRouter.get('/books/:bookId', bookController.getBookById);

export default bookRouter;