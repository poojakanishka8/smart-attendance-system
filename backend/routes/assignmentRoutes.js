import express from 'express';
import {
  createAssignment,
  getAssignments,
  submitAssignment,
  getSubmissions,
} from '../controllers/assignmentController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router
  .route('/')
  .post(protect, admin, createAssignment)
  .get(protect, getAssignments);

router.post('/:id/submit', protect, submitAssignment);
router.get('/:id/submissions', protect, admin, getSubmissions);

export default router;
