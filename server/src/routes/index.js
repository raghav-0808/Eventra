import { Router } from 'express';
import authRoutes from './auth.routes.js';
import healthRoutes from './health.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);

// Future feature routes will be mounted here:
// router.use('/events', eventRoutes);
// router.use('/bookings', bookingRoutes);

export default router;
