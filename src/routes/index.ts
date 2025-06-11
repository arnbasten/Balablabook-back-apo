import { Router } from 'express';

import authRoutes from './auth.routes';
import bookRoutes from './book.routes';
import meRoutes from './me.routes';

const router = Router();

router.use(authRoutes);
router.use(bookRoutes);
router.use(meRoutes);

export default router;
