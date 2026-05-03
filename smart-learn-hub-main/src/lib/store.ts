// Shared localStorage state for cross-role data flow
import { User, AttendanceRecord, Assignment, Activity, Notification } from "./types";
import { mockAttendance, mockAssignments, mockActivities, mockNotifications, mockStudents, departmentSubjects, departments } from "./mockData";

const KEYS = {
  USERS: "sc_users",
  CURRENT_USER: "currentUser",
  SESSIONS: "sc_sessions",
  ATTENDANCE: "sc_attendance",
  ASSIGNMENTS: "sc_assignments",
  ACTIVITIES: "sc_activities",
  NOTIFICATIONS: "sc_notifications",
};

// --- Generic helpers ---
function get<T>(key: string, fallback: T): T {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch { return fallback; }
}
function set(key: string, val: unknown) {
  localStorage.setItem(key, JSON.stringify(val));
}

// --- Users (signup/login) ---
export interface StoredUser extends User {
  id: string;
}

const defaultUsers: StoredUser[] = [
  { id: "admin-1", email: "admin@edu.com", password: "admin123", role: "admin", name: "Dr. Sarah Mitchell", regNumber: "ADM001", department: "Administration" },
  { id: "stu-1", email: "student@edu.com", password: "student123", role: "student", name: "Sri Nithish", regNumber: "STU2024001", department: "Computer Science" },
];

export function getUsers(): StoredUser[] {
  return get<StoredUser[]>(KEYS.USERS, defaultUsers);
}
export function saveUsers(users: StoredUser[]) { set(KEYS.USERS, users); }

export function signupUser(data: { name: string; email: string; password: string; regNumber: string; department: string }): StoredUser | null {
  const users = getUsers();
  if (users.find(u => u.email === data.email || u.regNumber === data.regNumber)) return null;
  const newUser: StoredUser = { ...data, id: `stu-${Date.now()}`, role: "student" };
  users.push(newUser);
  saveUsers(users);
  return newUser;
}

export function loginUser(emailOrReg: string, password: string, role: string): StoredUser | null {
  const users = getUsers();
  return users.find(u => (u.email === emailOrReg || u.regNumber === emailOrReg) && u.password === password && u.role === role) || null;
}

export function updateUserProfile(id: string, updates: Partial<StoredUser>) {
  const users = getUsers();
  const idx = users.findIndex(u => u.id === id);
  if (idx >= 0) {
    users[idx] = { ...users[idx], ...updates };
    saveUsers(users);
    // Also update currentUser if same
    const current = get<StoredUser | null>(KEYS.CURRENT_USER, null);
    if (current && current.id === id) {
      set(KEYS.CURRENT_USER, users[idx]);
    }
    return users[idx];
  }
  return null;
}

// --- Session codes (attendance) ---
export interface SessionCode {
  id: string;
  code: string;
  department: string;
  subject: string;
  date: string;
  createdAt: number;
  expiresAt: number;
}

export function getSessions(): SessionCode[] { return get<SessionCode[]>(KEYS.SESSIONS, []); }
export function saveSessions(s: SessionCode[]) { set(KEYS.SESSIONS, s); }

export function createSession(dept: string, subject: string): SessionCode {
  const sessions = getSessions();
  const code = Math.random().toString(36).substring(2, 8).toUpperCase();
  const now = Date.now();
  const session: SessionCode = {
    id: `sess-${now}`, code, department: dept, subject,
    date: new Date().toISOString().split("T")[0],
    createdAt: now, expiresAt: now + 30 * 60 * 1000, // 30 min
  };
  sessions.push(session);
  saveSessions(sessions);
  return session;
}

// --- Attendance ---
export interface AttendanceEntry {
  sessionId: string;
  studentId: string;
  studentName: string;
  regNumber: string;
  department: string;
  subject: string;
  date: string;
  status: "Present" | "Absent";
  markedAt: number;
}

export function getAttendanceEntries(): AttendanceEntry[] { return get<AttendanceEntry[]>(KEYS.ATTENDANCE, []); }
export function saveAttendanceEntries(a: AttendanceEntry[]) { set(KEYS.ATTENDANCE, a); }

export function markAttendanceWithCode(code: string, student: StoredUser): { success: boolean; message: string } {
  const sessions = getSessions();
  const session = sessions.find(s => s.code === code);
  if (!session) return { success: false, message: "Invalid session code" };
  if (Date.now() > session.expiresAt) return { success: false, message: "Session code expired" };
  
  const entries = getAttendanceEntries();
  const already = entries.find(e => e.sessionId === session.id && e.studentId === student.id);
  if (already) return { success: false, message: "Already marked attendance for this session" };
  
  entries.push({
    sessionId: session.id, studentId: student.id, studentName: student.name,
    regNumber: student.regNumber, department: student.department,
    subject: session.subject, date: session.date, status: "Present", markedAt: Date.now(),
  });
  saveAttendanceEntries(entries);
  return { success: true, message: "Attendance marked successfully!" };
}

// --- Assignments (shared) ---
export interface SharedAssignment extends Assignment {
  postedBy?: string;
}

export function getSharedAssignments(): SharedAssignment[] {
  return get<SharedAssignment[]>(KEYS.ASSIGNMENTS, mockAssignments.map(a => ({ ...a, postedBy: "admin-1" })));
}
export function saveSharedAssignments(a: SharedAssignment[]) { set(KEYS.ASSIGNMENTS, a); }

export interface AssignmentSubmission {
  assignmentId: string;
  studentId: string;
  studentName: string;
  regNumber: string;
  department: string;
  submittedAt: string;
  content: string;
}

export function getSubmissions(): AssignmentSubmission[] { return get<AssignmentSubmission[]>("sc_submissions", []); }
export function saveSubmissions(s: AssignmentSubmission[]) { set("sc_submissions", s); }

// --- Notifications (shared) ---
export function getSharedNotifications(): Notification[] {
  return get<Notification[]>(KEYS.NOTIFICATIONS, mockNotifications);
}
export function saveSharedNotifications(n: Notification[]) { set(KEYS.NOTIFICATIONS, n); }

// --- Initialize store on first load ---
export function initStore() {
  if (!localStorage.getItem(KEYS.USERS)) saveUsers(defaultUsers);
  if (!localStorage.getItem(KEYS.ASSIGNMENTS)) saveSharedAssignments(mockAssignments.map(a => ({ ...a, postedBy: "admin-1" })));
  if (!localStorage.getItem(KEYS.NOTIFICATIONS)) saveSharedNotifications(mockNotifications);
}
