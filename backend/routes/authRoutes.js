import express from 'express';
import { register, login, verifyEmail } from '../controllers/authController.js';
import validate from '../middlewares/validate.js';
import { registerValidation, loginValidation } from '../validators/authValidator.js';
import { authLimiter } from '../middlewares/rateLimiter.js';

const router = express.Router();

router.post('/register', validate(registerValidation), register);
router.post('/login', authLimiter, validate(loginValidation), login);
router.get('/verify-email/:resettoken', verifyEmail);

export default router;
