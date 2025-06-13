import { Router } from 'express';

// Routes
import authRoutes from './auth.routes';
import bookRoutes from './book.routes';
import userRoutes from './user.routes';

const router = Router();

// Register routes
router.use(authRoutes);
router.use(bookRoutes);
router.use(userRoutes);

export default router;