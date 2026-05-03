import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';
import User from './User.js';

const Notification = sequelize.define(
  'Notification',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('Info', 'Warning', 'Assignment', 'Attendance'),
      defaultValue: 'Info',
    },
    recipient: {
      // JSON array of user IDs, empty for all
      type: DataTypes.JSON,
      defaultValue: [],
    },
    readBy: {
      // JSON array of user IDs who have read it
      type: DataTypes.JSON,
      defaultValue: [],
    },
    createdBy: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: User,
        key: 'id',
      },
    },
  },
  {
    timestamps: true,
  }
);

export default Notification;
