import { Router } from 'express';
import { isAuthenticated } from '../middlewares/isAuthenticated.middleware';
import * as listController from '../controllers/list.controller.ts';

const listRouter = Router();

listRouter.get('/me/list' listController.getList);

//listRouter.post('/me/list' listController.getList); <= pr ne pas zapper

export default listRouter;


