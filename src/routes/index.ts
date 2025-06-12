import { Router } from 'express';

// Routes
import authRoutes from './auth.routes';
import bookRoutes from './book.routes';

const router = Router();

// Register routes
router.use(authRoutes);
router.use(bookRoutes);

export default router;