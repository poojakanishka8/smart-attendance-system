import { useState, useEffect } from "react";
import StatCard from "@/components/StatCard";
import ProgressBar from "@/components/ProgressBar";
import DepartmentFilter from "@/components/DepartmentFilter";
import { getUsers, getAttendanceEntries, getSessions, getSharedAssignments, getSubmissions } from "@/lib/store";
import { departments } from "@/lib/mockData";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, ClipboardCheck, FileText, Activity } from "lucide-react";

const COLORS = ["hsl(199, 89%, 60%)", "hsl(152, 60%, 42%)", "hsl(187, 86%, 53%)", "hsl(0, 72%, 50%)"];

const AdminDashboard = () => {
  const [deptFilter, setDeptFilter] = useState("All");
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  const allStudents = getUsers().filter(u => u.role === "student");
  const filtered = deptFilter === "All" ? allStudents : allStudents.filter(s => s.department === deptFilter);

  const sessions = getSessions();
  const entries = getAttendanceEntries();
  const assignments = getSharedAssignments();
  const submissions = getSubmissions();

  // Per-student attendance %
  const getStudentAttendance = (studentId: string, dept: string) => {
    const deptSessions = sessions.filter(s => s.department === dept);
    if (deptSessions.length === 0) return 0;
    const present = entries.filter(e => e.studentId === studentId && deptSessions.some(s => s.id === e.sessionId)).length;
    return Math.round((present / deptSessions.length) * 100);
  };

  const avgAttendance = filtered.length ? Math.round(filtered.reduce((s, st) => s + getStudentAttendance(st.id, st.department), 0) / filtered.length) : 0;
  const totalAssignments = assignments.filter(a => deptFilter === "All" || a.department === deptFilter).length;
  const totalSubmissions = submissions.filter(s => {
    const a = assignments.find(a2 => a2.id === s.assignmentId);
    return a && (deptFilter === "All" || a.department === deptFilter);
  }).length;

  const attendanceData = filtered.map(s => ({
    name: s.name.split(" ")[0],
    attendance: getStudentAttendance(s.id, s.department),
  }));

  const deptData = departments.map(d => ({
    name: d.split(" ")[0],
    count: allStudents.filter(s => s.department === d).length,
  }));

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground">Admin <span className="gradient-text">Dashboard</span></h1>
        <p className="text-muted-foreground text-sm mt-1">Overview of all students and academics</p>
      </div>

      <DepartmentFilter selected={deptFilter} onChange={setDeptFilter} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={filtered.length} icon={Users} variant="primary" />
        <StatCard title="Avg Attendance" value={`${avgAttendance}%`} icon={ClipboardCheck} variant="success">
          <ProgressBar value={avgAttendance} variant="success" size="sm" />
        </StatCard>
        <StatCard title="Submissions" value={totalSubmissions} icon={FileText} variant="primary" description={`of ${totalAssignments} assignments`} />
        <StatCard title="Sessions" value={sessions.length} icon={Activity} variant="primary" description="Total sessions created" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-primary/10 p-5 card-shadow animate-fade-in">
          <h3 className="font-semibold text-card-foreground mb-4">Student Attendance Overview</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={attendanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(215 30% 22%)" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(215 20% 55%)" }} />
              <YAxis tick={{ fontSize: 12, fill: "hsl(215 20% 55%)" }} />
              <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(215 30% 22%)", background: "hsl(222 47% 14%)", color: "hsl(210 40% 92%)" }} />
              <Bar dataKey="attendance" fill="hsl(199, 89%, 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-xl border border-primary/10 p-5 card-shadow animate-fade-in">
          <h3 className="font-semibold text-card-foreground mb-4">Students by Department</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={deptData} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, count }) => `${name}: ${count}`}>
                {deptData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(215 30% 22%)", background: "hsl(222 47% 14%)", color: "hsl(210 40% 92%)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Students table */}
      <div className="bg-card rounded-xl border border-primary/10 card-shadow animate-fade-in overflow-hidden">
        <div className="p-5 border-b border-border">
          <h3 className="font-semibold text-card-foreground">Students — {deptFilter === "All" ? "All Departments" : deptFilter}</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-muted/50 border-b border-border">
                {["Student", "Reg No", "Department", "Attendance %", "Submissions"].map(h => (
                  <th key={h} className="text-left px-5 py-3 text-xs font-semibold text-primary uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(s => {
                const att = getStudentAttendance(s.id, s.department);
                const studentSubs = submissions.filter(sub => sub.studentId === s.id).length;
                return (
                  <tr key={s.id} className="hover:bg-primary/5 transition-colors">
                    <td className="px-5 py-3 text-sm font-medium text-card-foreground">{s.name}</td>
                    <td className="px-5 py-3 text-sm text-muted-foreground">{s.regNumber}</td>
                    <td className="px-5 py-3 text-sm text-muted-foreground">{s.department}</td>
                    <td className="px-5 py-3 w-36">
                      <div className="flex items-center gap-2">
                        <ProgressBar value={att} variant={att >= 75 ? "success" : "destructive"} size="sm" />
                        <span className="text-xs font-semibold text-card-foreground">{att}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-card-foreground">{studentSubs}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="px-5 py-8 text-center text-muted-foreground text-sm">No students found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
