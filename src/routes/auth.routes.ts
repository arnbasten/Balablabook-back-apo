import { Router } from 'express';
const router = Router();

// POST /login
router.post('/login',  authController.login );

// POST /register
router.post('/register',  authController.register );

export default router;

