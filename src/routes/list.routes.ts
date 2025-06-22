import { Router } from 'express';
import { isAuthenticated } from '../middlewares/isAuthenticated.middleware';
import * as listController from '../controllers/list.controller';

const listRouter = Router();

listRouter.get('/me/list', isAuthenticated, listController.getUserList);
// TODO: get livres d'une liste 
listRouter.get('/me/list/:listId', isAuthenticated, listController.getBooksList)
listRouter.post('/me/list', isAuthenticated, listController.createUserList); 
listRouter.post('/me/list/:listId/add-book', isAuthenticated, listController.addBookToList);

listRouter.delete('/me/list/:listId/delete-book', isAuthenticated, listController.dropBookFromList);


listRouter.delete('/me/list/:listId/deleteList', isAuthenticated, listController.deleteList);



export default listRouter;


