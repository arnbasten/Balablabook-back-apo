import { Router } from 'express';

// Routes
import authRoutes from './auth.routes';
import bookRoutes from './book.routes';
import userRoutes from './user.routes';
import listRoutes from './list.routes';

const router = Router();

// Register routes
router.use(authRoutes);
router.use(bookRoutes);
router.use(userRoutes);
router.use(listRoutes);

export default router;