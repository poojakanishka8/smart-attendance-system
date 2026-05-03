import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { getSharedAssignments, getSharedNotifications, getAttendanceEntries } from "@/lib/store";
import StatCard from "@/components/StatCard";
import ProgressBar from "@/components/ProgressBar";
import { mockActivities, attendanceChartData } from "@/lib/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { ClipboardCheck, FileText, Activity, Bell } from "lucide-react";

const COLORS = ["hsl(199, 89%, 60%)", "hsl(152, 60%, 42%)", "hsl(0, 72%, 50%)"];

const StudentDashboard = () => {
  const { user } = useAuth();
  const [, setTick] = useState(0);

  // Refresh data periodically
  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  const attendance = getAttendanceEntries().filter(a => user && a.studentId === user.id);
  const presentCount = attendance.filter(a => a.status === "Present").length;
  const totalSessions = attendance.length || 1;
  const attendancePercent = Math.round((presentCount / totalSessions) * 100);

  const assignments = getSharedAssignments().filter(a => !a.department || a.department === user?.department);
  const pendingAssignments = assignments.filter(a => a.status === "Pending").length;
  const submittedAssignments = assignments.filter(a => a.status !== "Pending").length;

  const activityProgress = Math.round(mockActivities.reduce((s, a) => s + a.progress, 0) / mockActivities.length);
  const notifications = getSharedNotifications();
  const unreadNotifs = notifications.filter(n => !n.read).length;

  const pieData = [
    { name: "Present", value: presentCount || 7 },
    { name: "Absent", value: Math.max(0, totalSessions - presentCount) || 3 },
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground">Welcome back, <span className="gradient-text">{user?.name}</span>! 👋</h1>
        <p className="text-muted-foreground text-sm mt-1">Here's your academic overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Attendance" value={`${attendancePercent}%`} icon={ClipboardCheck} variant="primary" description="Overall attendance">
          <ProgressBar value={attendancePercent} variant={attendancePercent >= 75 ? "primary" : "destructive"} size="sm" />
        </StatCard>
        <StatCard title="Activities" value={`${activityProgress}%`} icon={Activity} variant="accent" description="Completion rate">
          <ProgressBar value={activityProgress} variant="primary" size="sm" />
        </StatCard>
        <StatCard title="Assignments" value={`${pendingAssignments} Pending`} icon={FileText} variant="warning" description={`${submittedAssignments} submitted`} />
        <StatCard title="Notifications" value={unreadNotifs} icon={Bell} variant="primary" description="Unread alerts" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-primary/10 p-5 card-shadow animate-fade-in">
          <h3 className="font-semibold text-card-foreground mb-4">Attendance Trend</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={attendanceChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 30% 22%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(215 20% 55%)" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(215 20% 55%)" }} />
              <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(215 30% 22%)", background: "hsl(222 47% 14%)", color: "hsl(210 40% 92%)" }} />
              <Bar dataKey="attendance" fill="hsl(199, 89%, 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl border border-primary/10 p-5 card-shadow animate-fade-in">
          <h3 className="font-semibold text-card-foreground mb-4">Attendance Breakdown</h3>
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name, value }) => `${name}: ${value}`}>
                {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(215 30% 22%)", background: "hsl(222 47% 14%)", color: "hsl(210 40% 92%)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-primary/10 p-5 card-shadow animate-fade-in">
        <h3 className="font-semibold text-card-foreground mb-4">Recent Notifications</h3>
        <div className="space-y-3">
          {notifications.slice(0, 4).map(n => {
            const colors: Record<string, string> = { warning: "bg-warning/10 text-warning", error: "bg-destructive/10 text-destructive", success: "bg-success/10 text-success", info: "bg-primary/10 text-primary" };
            return (
              <div key={n.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50 border border-border hover:border-primary/20 transition-colors">
                <div className={`px-2 py-0.5 rounded text-xs font-medium ${colors[n.type]}`}>{n.type}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-card-foreground truncate">{n.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{n.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
