import { User, AttendanceRecord, Assignment, Activity, Notification, StudentProfile } from "./types";

export const departments = ["Computer Science", "Information Technology", "Electronics", "Mechanical"];

export const departmentSubjects: Record<string, string[]> = {
  "Computer Science": ["Data Structures", "Operating Systems", "Web Development", "Database Systems"],
  "Information Technology": ["Networking", "Cloud Computing", "Cyber Security", "Software Engineering"],
  "Electronics": ["Digital Electronics", "Signal Processing", "VLSI Design", "Embedded Systems"],
  "Mechanical": ["Thermodynamics", "Fluid Mechanics", "Machine Design", "Manufacturing"],
};

export const mockUsers: User[] = [
  { email: "student@edu.com", password: "student123", role: "student", name: "Sri Nithish", regNumber: "STU2024001", department: "Computer Science" },
  { email: "admin@edu.com", password: "admin123", role: "admin", name: "Dr. Sarah Mitchell", regNumber: "ADM001", department: "Administration" },
];

export const mockAttendance: AttendanceRecord[] = [
  { date: "2024-03-18", subject: "Data Structures", status: "Present", department: "Computer Science" },
  { date: "2024-03-18", subject: "Operating Systems", status: "Present", department: "Computer Science" },
  { date: "2024-03-17", subject: "Data Structures", status: "Absent", department: "Computer Science" },
  { date: "2024-03-17", subject: "Web Development", status: "Present", department: "Computer Science" },
  { date: "2024-03-16", subject: "Operating Systems", status: "Late", department: "Computer Science" },
  { date: "2024-03-16", subject: "Database Systems", status: "Present", department: "Computer Science" },
  { date: "2024-03-15", subject: "Data Structures", status: "Present", department: "Computer Science" },
  { date: "2024-03-15", subject: "Web Development", status: "Present", department: "Computer Science" },
  { date: "2024-03-14", subject: "Database Systems", status: "Absent", department: "Computer Science" },
  { date: "2024-03-14", subject: "Operating Systems", status: "Present", department: "Computer Science" },
];

export const mockAssignments: Assignment[] = [
  { id: "1", title: "Binary Tree Implementation", subject: "Data Structures", department: "Computer Science", dueDate: "2024-03-25", description: "Implement a binary search tree with insert, delete, and search operations.", status: "Pending", maxMarks: 100, submittedBy: ["STU2024002", "STU2024003"] },
  { id: "2", title: "Process Scheduling Simulation", subject: "Operating Systems", department: "Computer Science", dueDate: "2024-03-22", description: "Simulate FCFS, SJF, and Round Robin scheduling algorithms.", status: "Submitted", maxMarks: 50, submittedBy: ["STU2024001", "STU2024002"] },
  { id: "3", title: "React Portfolio Website", subject: "Web Development", department: "Computer Science", dueDate: "2024-03-20", description: "Build a personal portfolio website using React.", status: "Graded", marks: 85, maxMarks: 100, feedback: "Excellent design and responsiveness!", submittedBy: ["STU2024001"] },
  { id: "4", title: "ER Diagram Design", subject: "Database Systems", department: "Computer Science", dueDate: "2024-03-28", description: "Design an ER diagram for a library management system.", status: "Pending", maxMarks: 40, submittedBy: [] },
  { id: "5", title: "Network Topology Design", subject: "Networking", department: "Information Technology", dueDate: "2024-03-26", description: "Design a campus network topology.", status: "Pending", maxMarks: 50, submittedBy: [] },
  { id: "6", title: "AWS EC2 Deployment", subject: "Cloud Computing", department: "Information Technology", dueDate: "2024-03-24", description: "Deploy a web application on AWS EC2.", status: "Submitted", maxMarks: 60, submittedBy: ["STU2024003", "STU2024005"] },
];

export const mockActivities: Activity[] = [
  { id: "1", title: "Hackathon Preparation", category: "Technical", progress: 75, dueDate: "2024-04-01", description: "Prepare for the inter-college hackathon.", department: "Computer Science" },
  { id: "2", title: "Research Paper Review", category: "Academic", progress: 40, dueDate: "2024-03-30", description: "Review and summarize 3 research papers on AI.", department: "Computer Science" },
  { id: "3", title: "Community Service", category: "Extra-curricular", progress: 100, dueDate: "2024-03-15", description: "Participate in campus cleanup drive.", department: "All" },
  { id: "4", title: "Workshop: Cloud Computing", category: "Technical", progress: 60, dueDate: "2024-04-05", description: "Complete AWS cloud practitioner workshop.", department: "Information Technology" },
  { id: "5", title: "Sports Tournament", category: "Extra-curricular", progress: 20, dueDate: "2024-04-10", description: "Practice for inter-department cricket tournament.", department: "All" },
];

export const mockNotifications: Notification[] = [
  { id: "1", title: "Low Attendance Alert", message: "Your attendance in Data Structures has dropped below 75%. Please ensure regular attendance.", type: "warning", date: "2024-03-18", read: false },
  { id: "2", title: "Assignment Due Tomorrow", message: "Process Scheduling Simulation is due tomorrow. Submit before 11:59 PM.", type: "error", date: "2024-03-21", read: false },
  { id: "3", title: "Grade Published", message: "Your React Portfolio Website assignment has been graded. Score: 85/100.", type: "success", date: "2024-03-19", read: true },
  { id: "4", title: "New Assignment Posted", message: "A new assignment 'ER Diagram Design' has been posted for Database Systems.", type: "info", date: "2024-03-18", read: false },
  { id: "5", title: "Hackathon Registration Open", message: "Inter-college hackathon registrations are now open. Register before March 25.", type: "info", date: "2024-03-17", read: true },
];

export const mockStudents: StudentProfile[] = [
  { id: "1", name: "Alex Johnson", regNumber: "STU2024001", email: "alex@edu.com", department: "Computer Science", semester: 4, attendancePercent: 78, activityPercent: 65 },
  { id: "2", name: "Maria Garcia", regNumber: "STU2024002", email: "maria@edu.com", department: "Computer Science", semester: 4, attendancePercent: 92, activityPercent: 80 },
  { id: "3", name: "James Wilson", regNumber: "STU2024003", email: "james@edu.com", department: "Information Technology", semester: 4, attendancePercent: 65, activityPercent: 45 },
  { id: "4", name: "Emma Davis", regNumber: "STU2024004", email: "emma@edu.com", department: "Computer Science", semester: 4, attendancePercent: 88, activityPercent: 90 },
  { id: "5", name: "Liam Brown", regNumber: "STU2024005", email: "liam@edu.com", department: "Information Technology", semester: 4, attendancePercent: 71, activityPercent: 55 },
  { id: "6", name: "Sophia Martinez", regNumber: "STU2024006", email: "sophia@edu.com", department: "Electronics", semester: 4, attendancePercent: 95, activityPercent: 88 },
  { id: "7", name: "Noah Clark", regNumber: "STU2024007", email: "noah@edu.com", department: "Mechanical", semester: 4, attendancePercent: 60, activityPercent: 40 },
  { id: "8", name: "Olivia White", regNumber: "STU2024008", email: "olivia@edu.com", department: "Electronics", semester: 4, attendancePercent: 82, activityPercent: 72 },
];

export const attendanceChartData = [
  { month: "Jan", attendance: 85 },
  { month: "Feb", attendance: 78 },
  { month: "Mar", attendance: 82 },
  { month: "Apr", attendance: 90 },
  { month: "May", attendance: 75 },
  { month: "Jun", attendance: 88 },
];
