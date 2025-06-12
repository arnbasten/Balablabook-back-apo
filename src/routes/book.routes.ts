import { Router } from 'express';

import * as bookController from '../controllers/book.controller';

const bookRouter = Router();

// GET /books?order=random&count=6
bookRouter.get('/books', bookController.getBooks);

export default bookRouter;