import express from 'express';
import {
  generateSession,
  markAttendance,
  getAdminSessions,
} from '../controllers/attendanceController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Admin creates session or views all sessions they created
router
  .route('/session')
  .post(protect, admin, generateSession)
  .get(protect, admin, getAdminSessions);

// Student submits code
router.post('/mark', protect, markAttendance);

export default router;
