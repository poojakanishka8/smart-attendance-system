import asyncHandler from 'express-async-handler';
import Attendance from '../models/Attendance.js';
import User from '../models/User.js';

const generateSessionCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

const generateSession = asyncHandler(async (req, res) => {
  const { department, subject } = req.body;

  if (!department || !subject) {
    res.status(400);
    throw new Error('Please provide department and subject');
  }

  const sessionCode = generateSessionCode();
  const expiresAt = new Date(Date.now() + 30 * 60000); 

  const attendance = await Attendance.create({
    sessionCode,
    department,
    subject,
    createdBy: req.user.id,
    expiresAt,
    presentStudents: [],
  });

  res.status(201).json(attendance);
});

const markAttendance = asyncHandler(async (req, res) => {
  const { sessionCode } = req.body;

  if (req.user.role !== 'Student') {
    res.status(403);
    throw new Error('Only students can mark attendance');
  }

  const session = await Attendance.findOne({ where: { sessionCode: sessionCode.toUpperCase() } });

  if (!session) {
    res.status(404);
    throw new Error('Session not found or invalid code');
  }

  if (Date.now() > new Date(session.expiresAt).getTime()) {
    res.status(400);
    throw new Error('Session code has expired');
  }

  const presentList = session.presentStudents || [];
  if (presentList.includes(req.user.id)) {
    res.status(400);
    throw new Error('Attendance already marked');
  }

  // With Sequelize/MySQL JSON fields, we must assignment entirely new array or call changed()
  const updatedList = [...presentList, req.user.id];
  session.presentStudents = updatedList;
  await session.save();

  res.json({ message: 'Attendance marked as present' });
});

const getAdminSessions = asyncHandler(async (req, res) => {
  const sessions = await Attendance.findAll({
    where: { createdBy: req.user.id },
    order: [['createdAt', 'DESC']],
  });
  
  // To populate "presentStudents" JSON array with names, we can map them
  const populatedSessions = await Promise.all(
    sessions.map(async (sess) => {
      const users = await User.findAll({
        where: { id: sess.presentStudents || [] },
        attributes: ['id', 'name', 'regNumber', 'email']
      });
      const data = sess.toJSON();
      data.presentStudentsData = users;
      return data;
    })
  );

  res.json(populatedSessions);
});

export { generateSession, markAttendance, getAdminSessions };
