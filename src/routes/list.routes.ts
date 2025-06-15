import { Router } from 'express';
import { isAuthenticated } from '../middlewares/isAuthenticated.middleware';
import *as listController from '../controllers/list.controller';

const listRouter = Router();

listRouter.post('/me/list', isAuthenticated, listController.addList); 

// listRouter.get('/me/list', isAuthenticated, listController.listPage);

export default listRouter;


