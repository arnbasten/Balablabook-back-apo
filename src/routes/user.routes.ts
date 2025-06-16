import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { isAuthenticated } from '../middlewares/isAuthenticated.middleware';

const router = Router();

router.get('/me', isAuthenticated, userController.getLoggedInUserData);
// router.post('/me/list/add-book', isAuthenticated, authenticate, listController.addBookToList);

export default router;
