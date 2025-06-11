import { Router } from 'express';
const router = Router();
import * as authController from '../controllers/auth.controller';

// POST /login
router.post('/login',  authController.login );

// POST /register
router.post('/register',  authController.register );

export default router;



