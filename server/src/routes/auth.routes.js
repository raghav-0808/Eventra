import { Router } from 'express';
import {
  getCurrentUser,
  login,
  register,
  updateProfile,
} from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { validateBody } from '../middlewares/validate.middleware.js';
import {
  loginSchema,
  registerSchema,
  updateProfileSchema,
} from '../validators/auth.validator.js';

const router = Router();

router.post('/register', validateBody(registerSchema), register);
router.post('/login', validateBody(loginSchema), login);

router.get('/me', authenticate, getCurrentUser);
router.patch('/me', authenticate, validateBody(updateProfileSchema), updateProfile);

export default router;
