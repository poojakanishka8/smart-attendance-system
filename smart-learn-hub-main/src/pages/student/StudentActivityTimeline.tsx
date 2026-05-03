import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getAttendanceEntries, getSharedAssignments, getSubmissions, getSharedNotifications } from "@/lib/store";
import { FileText, ClipboardCheck, Bell, Upload, Clock } from "lucide-react";

interface TimelineEvent {
  id: string;
  type: "attendance" | "assignment_posted" | "submission" | "notification";
  title: string;
  description: string;
  timestamp: number;
  icon: typeof FileText;
  color: string;
}

const StudentActivityTimeline = () => {
  const { user } = useAuth();
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  const events: TimelineEvent[] = [];

  // Attendance entries
  const attendance = getAttendanceEntries().filter(a => user && a.studentId === user.id);
  attendance.forEach(a => {
    events.push({
      id: `att-${a.sessionId}`,
      type: "attendance",
      title: "Attendance Marked",
      description: `Marked present for ${a.subject} (${a.department})`,
      timestamp: a.markedAt,
      icon: ClipboardCheck,
      color: "text-success bg-success/10 border-success/20",
    });
  });

  // Assignments posted
  const assignments = getSharedAssignments().filter(a => !a.department || a.department === user?.department);
  assignments.forEach(a => {
    events.push({
      id: `asgn-${a.id}`,
      type: "assignment_posted",
      title: "Assignment Posted",
      description: `"${a.title}" for ${a.subject} — Due: ${a.dueDate}`,
      timestamp: new Date(a.dueDate).getTime() - 7 * 24 * 60 * 60 * 1000,
      icon: FileText,
      color: "text-primary bg-primary/10 border-primary/20",
    });
  });

  // Submissions
  const submissions = getSubmissions().filter(s => user && s.studentId === user.id);
  submissions.forEach(s => {
    const asgn = assignments.find(a => a.id === s.assignmentId);
    events.push({
      id: `sub-${s.assignmentId}`,
      type: "submission",
      title: "Assignment Submitted",
      description: `Submitted "${asgn?.title || "Assignment"}"`,
      timestamp: new Date(s.submittedAt).getTime(),
      icon: Upload,
      color: "text-accent bg-accent/10 border-accent/20",
    });
  });

  // Notifications
  const notifications = getSharedNotifications();
  notifications.forEach(n => {
    events.push({
      id: `notif-${n.id}`,
      type: "notification",
      title: n.title,
      description: n.message,
      timestamp: new Date(n.date).getTime(),
      icon: Bell,
      color: "text-warning bg-warning/10 border-warning/20",
    });
  });

  // Sort by timestamp descending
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
    <div className="max-w-3xl mx-auto p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground animate-fade-in">Activity Timeline</h1>
      <p className="text-sm text-muted-foreground">Your complete activity history</p>

      {events.length === 0 ? (
        <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground text-sm">
          No activity yet. Start by marking attendance or submitting an assignment.
        </div>
      ) : (
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-0">
            {events.map((event, i) => (
              <div key={event.id + i} className="relative flex gap-4 pb-6 animate-fade-in">
                {/* Icon circle */}
                <div className={`relative z-10 flex items-center justify-center w-10 h-10 rounded-full border shrink-0 ${event.color}`}>
                  <event.icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="flex-1 bg-card rounded-xl border border-primary/10 p-4 card-shadow hover:card-shadow-hover transition-all">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-card-foreground">{event.title}</h3>
                      <p className="text-sm text-muted-foreground mt-0.5">{event.description}</p>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatTime(event.timestamp)}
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

export default StudentActivityTimeline;
