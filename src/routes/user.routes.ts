import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import * as listController from '../controllers/list.controller';
import { isAuthenticated } from '../middlewares/isAuthenticated.middleware';



const userRouter = Router();



userRouter.get('/me', isAuthenticated, userController.getLoggedInUserData);
console.log("je suis dans user.routes.ts");
userRouter.put('/me/update', isAuthenticated, userController.updateUser);

export default userRouter;