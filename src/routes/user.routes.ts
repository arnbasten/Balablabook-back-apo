import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { isAuthenticated } from '../middlewares/isAuthenticated.middleware';

const router = Router();

router.get('/me', isAuthenticated, userController.getLoggedInUserData);

export default router;
