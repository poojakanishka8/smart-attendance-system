import asyncHandler from 'express-async-handler';
import Assignment from '../models/Assignment.js';
import Submission from '../models/Submission.js';
import User from '../models/User.js';
import { Op } from 'sequelize';

const createAssignment = asyncHandler(async (req, res) => {
  const { title, description, dueDate, assignedTo } = req.body;

  if (!title || !description || !dueDate) {
    res.status(400);
    throw new Error('Please fill all required fields');
  }

  const assignment = await Assignment.create({
    title,
    description,
    dueDate,
    createdBy: req.user.id,
    assignedTo: assignedTo || [], 
  });

  res.status(201).json(assignment);
});

const getAssignments = asyncHandler(async (req, res) => {
  let query = {};

  // For students, Sequelize JSON array searches are complex. We fetch all and filter in memory 
  // or use JSON_CONTAINS if we were strictly writing raw queries. In memory filter is simple for now.
  if (req.user.role === 'Student') {
    const allAssignments = await Assignment.findAll({ order: [['createdAt', 'DESC']] });
    
    const filtered = allAssignments.filter(a => {
      return !a.assignedTo || a.assignedTo.length === 0 || a.assignedTo.includes(req.user.id);
    });
    
    return res.json(filtered);
  } else {
    // Admin sees only assignments they created
    query = { createdBy: req.user.id };
    const assignments = await Assignment.findAll({ where: query, order: [['createdAt', 'DESC']] });
    return res.json(assignments);
  }
});

const submitAssignment = asyncHandler(async (req, res) => {
  const { content } = req.body;

  if (req.user.role !== 'Student') {
    res.status(403);
    throw new Error('Only students can submit assignments');
  }

  const assignment = await Assignment.findByPk(req.params.id);
  
  if (!assignment) {
    res.status(404);
    throw new Error('Assignment not found');
  }

  if (Date.now() > new Date(assignment.dueDate).getTime()) {
    res.status(400);
    throw new Error('Deadline has passed');
  }

  const alreadySubmitted = await Submission.findOne({
    where: {
      assignmentId: req.params.id,
      studentId: req.user.id,
    }
  });

  if (alreadySubmitted) {
    res.status(400);
    throw new Error('You have already submitted this assignment');
  }

  const submission = await Submission.create({
    assignmentId: req.params.id,
    studentId: req.user.id,
    content,
  });

  res.status(201).json(submission);
});

const getSubmissions = asyncHandler(async (req, res) => {
  const assignment = await Assignment.findByPk(req.params.id);

  if (!assignment) {
    res.status(404);
    throw new Error('Assignment not found');
  }

  if (assignment.createdBy !== req.user.id) {
    res.status(403);
    throw new Error('Not authorized to view these submissions');
  }

  const submissions = await Submission.findAll({
    where: { assignmentId: req.params.id },
    include: [{
      model: User,
      attributes: ['id', 'name', 'regNumber', 'email']
    }]
  });
  
  res.json(submissions);
});

export { createAssignment, getAssignments, submitAssignment, getSubmissions };
