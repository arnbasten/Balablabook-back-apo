import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import * as listController from '../controllers/list.controller';
import * as bookController from '../controllers/book.controller';

const router = Router();
// GET /me
router.get('/me',  userController.getCurrentUser );
// GET /me/lists
router.get('/me/lists',  listController.getUserLists );
// POST /me/list/add-book
router.post('/me/list/add-book',  listController.addBookToList );
// PATCH /me/books/:id
router.patch('/me/books/:id',  bookController.updateReadingStatus );
// POST /me/list
router.post('/me/list',  listController.createList );
// PUT /me/lists/:id
router.put('/me/lists/:id',  listController.updateListName );
// DELETE /me/lists/:id
router.delete('/me/lists/:id',  listController.deleteList );
export default router;
