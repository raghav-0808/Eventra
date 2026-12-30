import { Router } from 'express';
import healthRoutes from './health.routes.js';

const router = Router();

router.use('/health', healthRoutes);

// Future feature routes will be mounted here:
// router.use('/auth', authRoutes);
// router.use('/events', eventRoutes);
// router.use('/bookings', bookingRoutes);

export default router;
