import express from 'express';
import { registerUser, loginUser, logoutUser, getCurrentUser, subscribeNewsletter, sendContactMessage } from '../controllers/user.controller.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.get('/me', getCurrentUser);
router.post('/newsletter/subscribe', subscribeNewsletter);
router.post('/contact', sendContactMessage);

export default router;
