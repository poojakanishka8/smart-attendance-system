import asyncHandler from 'express-async-handler';
import Notification from '../models/Notification.js';

const sendNotification = asyncHandler(async (req, res) => {
  const { title, message, type, recipient } = req.body;

  if (!title || !message) {
    res.status(400);
    throw new Error('Title and message are required');
  }

  const notification = await Notification.create({
    title,
    message,
    type: type || 'Info',
    recipient: recipient || [], 
    createdBy: req.user.id,
    readBy: [],
  });

  res.status(201).json(notification);
});

const getNotifications = asyncHandler(async (req, res) => {
  const allNotifications = await Notification.findAll({ order: [['createdAt', 'DESC']] });
  
  const filtered = allNotifications.filter(n => {
    return !n.recipient || n.recipient.length === 0 || n.recipient.includes(req.user.id);
  });

  res.json(filtered);
});

const markRead = asyncHandler(async (req, res) => {
  const notification = await Notification.findByPk(req.params.id);

  if (!notification) {
    res.status(404);
    throw new Error('Notification not found');
  }

  const isAll = !notification.recipient || notification.recipient.length === 0;
  const isForUser = notification.recipient && notification.recipient.includes(req.user.id);

  if (!isAll && !isForUser) {
    res.status(403);
    throw new Error('Not authorized');
  }

  const readList = notification.readBy || [];
  if (!readList.includes(req.user.id)) {
    notification.readBy = [...readList, req.user.id];
    await notification.save();
  }

  res.json({ message: 'Marked as read' });
});

const markAllRead = asyncHandler(async (req, res) => {
  const allNotifications = await Notification.findAll();
  
  for (let notif of allNotifications) {
    const isAll = !notif.recipient || notif.recipient.length === 0;
    const isForUser = notif.recipient && notif.recipient.includes(req.user.id);
    
    if (isAll || isForUser) {
      const readList = notif.readBy || [];
      if (!readList.includes(req.user.id)) {
        notif.readBy = [...readList, req.user.id];
        await notif.save();
      }
    }
  }

  res.json({ message: 'All marked as read' });
});

const deleteNotification = asyncHandler(async (req, res) => {
  const notification = await Notification.findByPk(req.params.id);

  if (!notification) {
    res.status(404);
    throw new Error('Notification not found');
  }

  if (req.user.role === 'Admin') {
    if (notification.createdBy !== req.user.id) {
      res.status(403);
      throw new Error('Not authorized to delete this');
    }
    await notification.destroy();
    res.json({ message: 'Notification removed' });
  } else {
    res.status(403);
    throw new Error('Only admins can permanently delete notifications');
  }
});

export {
  sendNotification,
  getNotifications,
  markRead,
  markAllRead,
  deleteNotification,
};
