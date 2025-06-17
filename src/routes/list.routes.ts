import { Router } from 'express';
import { isAuthenticated } from '../middlewares/isAuthenticated.middleware';
import * as listController from '../controllers/list.controller';

const listRouter = Router();

listRouter.get('/me/list', isAuthenticated, listController.getUserList); 
listRouter.post('/me/list', isAuthenticated, listController.createUserList); 
listRouter.post('/me/list/:listId/add-book', isAuthenticated, listController.addBookToList);
<<<<<<< HEAD
listRouter.delete('/me/list/:listId/delete-book', isAuthenticated, listController.dropBookFromList);

=======
listRouter.delete('/me/list/:listId/deleteList', isAuthenticated, listController.deleteList);
>>>>>>> 4a1225ca67ac445a3bf4a0ed389047a2af9675b2


export default listRouter;


