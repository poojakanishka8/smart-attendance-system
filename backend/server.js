import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import sequelize, { connectDB } from './config/db.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Sequelize models require import to be synced
import './models/User.js';
import './models/Attendance.js';
import './models/Assignment.js';
import './models/Submission.js';
import './models/Notification.js';

import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import attendanceRoutes from './routes/attendanceRoutes.js';
import assignmentRoutes from './routes/assignmentRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (req, res) => {
  res.send('API running on MySQL Database!');
});

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Sync SQL tables, then start server
sequelize.sync({ alter: true }).then(() => {
  console.log('SQL Database synced');
  app.listen(PORT, console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`));
}).catch(err => {
  console.error('Failed to sync db: ' + err.message);
});
