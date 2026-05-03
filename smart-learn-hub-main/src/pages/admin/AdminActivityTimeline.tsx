import { useState, useEffect } from "react";
import { getAttendanceEntries, getSharedAssignments, getSubmissions, getSharedNotifications, getUsers, getSessions } from "@/lib/store";
import DepartmentFilter from "@/components/DepartmentFilter";
import { FileText, ClipboardCheck, Bell, Upload, Clock, Users, Key } from "lucide-react";

interface TimelineEvent {
  id: string;
  type: string;
  title: string;
  description: string;
  timestamp: number;
  icon: typeof FileText;
  color: string;
}

const AdminActivityTimeline = () => {
  const [deptFilter, setDeptFilter] = useState("All");
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  const events: TimelineEvent[] = [];

  // Student registrations
  const students = getUsers().filter(u => u.role === "student");
  students.forEach(s => {
    if (deptFilter !== "All" && s.department !== deptFilter) return;
    events.push({
      id: `reg-${s.id}`, type: "registration", title: "Student Registered",
      description: `${s.name} (${s.regNumber}) — ${s.department}`,
      timestamp: parseInt(s.id.replace("stu-", "")) || Date.now() - 86400000,
      icon: Users, color: "text-primary bg-primary/10 border-primary/20",
    });
  });

  // Sessions created
  getSessions().forEach(s => {
    if (deptFilter !== "All" && s.department !== deptFilter) return;
    events.push({
      id: `sess-${s.id}`, type: "session", title: "Session Code Generated",
      description: `Code: ${s.code} — ${s.subject} (${s.department})`,
      timestamp: s.createdAt,
      icon: Key, color: "text-accent bg-accent/10 border-accent/20",
    });
  });

  // Attendance entries
  getAttendanceEntries().forEach(a => {
    if (deptFilter !== "All" && a.department !== deptFilter) return;
    events.push({
      id: `att-${a.sessionId}-${a.studentId}`, type: "attendance", title: "Attendance Marked",
      description: `${a.studentName} marked present for ${a.subject}`,
      timestamp: a.markedAt,
      icon: ClipboardCheck, color: "text-success bg-success/10 border-success/20",
    });
  });

  // Assignments posted
  getSharedAssignments().forEach(a => {
    if (deptFilter !== "All" && a.department !== deptFilter) return;
    events.push({
      id: `asgn-${a.id}`, type: "assignment", title: "Assignment Posted",
      description: `"${a.title}" — ${a.subject} (${a.department})`,
      timestamp: new Date(a.dueDate).getTime() - 7 * 24 * 60 * 60 * 1000,
      icon: FileText, color: "text-primary bg-primary/10 border-primary/20",
    });
  });

  // Submissions
  getSubmissions().forEach(s => {
    if (deptFilter !== "All" && s.department !== deptFilter) return;
    events.push({
      id: `sub-${s.assignmentId}-${s.studentId}`, type: "submission", title: "Assignment Submitted",
      description: `${s.studentName} submitted an assignment`,
      timestamp: new Date(s.submittedAt).getTime(),
      icon: Upload, color: "text-warning bg-warning/10 border-warning/20",
    });
  });

  // Notifications
  getSharedNotifications().forEach(n => {
    events.push({
      id: `notif-${n.id}`, type: "notification", title: n.title,
      description: n.message,
      timestamp: new Date(n.date).getTime(),
      icon: Bell, color: "text-info bg-info/10 border-info/20",
    });
  });

  events.sort((a, b) => b.timestamp - a.timestamp);

  const formatTime = (ts: number) => {
    const d = new Date(ts);
    if (isNaN(d.getTime())) return "Unknown";
    const now = Date.now();
    const diffMin = Math.round((now - ts) / 60000);
    if (diffMin < 1) return "Just now";
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffMin < 1440) return `${Math.round(diffMin / 60)}h ago`;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground animate-fade-in">Activity Timeline</h1>
      <DepartmentFilter selected={deptFilter} onChange={setDeptFilter} />

      {events.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground text-sm">No activity recorded yet.</div>
      ) : (
        <div className="relative">
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />
          <div className="space-y-0">
            {events.slice(0, 50).map((event, i) => (
              <div key={event.id + i} className="relative flex gap-4 pb-6 animate-fade-in">
                <div className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full border shrink-0 ${event.color}`}>
                  <event.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 bg-card rounded-xl border border-primary/10 p-4 card-shadow hover:card-shadow-hover transition-all">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-card-foreground">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mt-0.5">{event.description}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
                      <Clock className="h-3 w-3" />{formatTime(event.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminActivityTimeline;
