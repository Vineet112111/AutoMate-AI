import express from 'express';
import { login,logout,me } from '../controllers/auth.controller.js';
import { protect } from '../middleware/protect.js';

const authRoutes = express.Router();

authRoutes.post('/login', login);
authRoutes.post('/logout', logout);
authRoutes.get('/me', protect, me);

export default authRoutes;