import express from 'express';
import {
  getUserProfile,
  updateUserProfile,
  updateUserTheme,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router
  .route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

router.put('/theme', protect, updateUserTheme);

export default router;
