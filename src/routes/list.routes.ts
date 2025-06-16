import { Router } from 'express';
import { isAuthenticated } from '../middlewares/isAuthenticated.middleware';
import * as listController from '../controllers/list.controller';

const listRouter = Router();

listRouter.get('/me/list', isAuthenticated, listController.getUserList); 
listRouter.post('/me/list', isAuthenticated, listController.createUserList); 


export default listRouter;


