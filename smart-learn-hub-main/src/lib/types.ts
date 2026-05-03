export type UserRole = "student" | "admin";

export interface User {
  email: string;
  password: string;
  role: UserRole;
  name: string;
  regNumber: string;
  department: string;
  avatar?: string;
}

export interface AttendanceRecord {
  date: string;
  subject: string;
  status: "Present" | "Absent" | "Late";
  department?: string;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  department?: string;
  dueDate: string;
  description: string;
  status: "Pending" | "Submitted" | "Graded";
  marks?: number;
  maxMarks: number;
  feedback?: string;
  submittedBy?: string[];
}

export interface Activity {
  id: string;
  title: string;
  category: string;
  progress: number;
  dueDate: string;
  description: string;
  department?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "warning" | "info" | "success" | "error";
  date: string;
  read: boolean;
}

export interface StudentProfile {
  id: string;
  name: string;
  regNumber: string;
  email: string;
  department: string;
  semester: number;
  attendancePercent: number;
  activityPercent: number;
}
