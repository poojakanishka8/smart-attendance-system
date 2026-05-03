import { useState, useMemo } from "react";
import { departments, departmentSubjects } from "@/lib/mockData";
import { createSession, getSessions, getAttendanceEntries, getUsers } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import DepartmentFilter from "@/components/DepartmentFilter";
import { Key, Copy, Clock, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const AdminAttendance = () => {
  const [deptFilter, setDeptFilter] = useState("All");
  const [selectedDept, setSelectedDept] = useState(departments[0]);
  const [selectedSubject, setSelectedSubject] = useState(departmentSubjects[departments[0]][0]);
  const [, setTick] = useState(0);

  const refresh = () => setTick(t => t + 1);

  const sessions = getSessions();
  const entries = getAttendanceEntries();
  const students = getUsers().filter(u => u.role === "student");

  const handleGenerate = () => {
    const session = createSession(selectedDept, selectedSubject);
    toast.success(`Session code generated: ${session.code}`);
    refresh();
  };

  const filteredSessions = deptFilter === "All" ? sessions : sessions.filter(s => s.department === deptFilter);

  // Build attendance table per session
  const getSessionStudents = (sessionId: string, dept: string) => {
    const sessionEntries = entries.filter(e => e.sessionId === sessionId);
    const deptStudents = students.filter(s => s.department === dept);
    return deptStudents.map(s => {
      const entry = sessionEntries.find(e => e.studentId === s.id);
      return { ...s, status: entry ? "Present" as const : "Absent" as const };
    });
  };

  const subjects = useMemo(() => departmentSubjects[selectedDept] || [], [selectedDept]);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      <h1 className="text-2xl font-bold text-foreground animate-fade-in">Attendance Management</h1>

      {/* Generate Session Code */}
      <div className="bg-card rounded-xl border border-accent/20 p-5 card-shadow animate-fade-in">
        <h3 className="font-semibold text-card-foreground mb-4 flex items-center gap-2">
          <Key className="h-5 w-5 text-accent" /> Generate Session Code
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <Label className="text-muted-foreground">Department</Label>
            <select value={selectedDept} onChange={e => { setSelectedDept(e.target.value); setSelectedSubject(departmentSubjects[e.target.value]?.[0] || ""); }}
              className="mt-1 flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground">
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <Label className="text-muted-foreground">Subject</Label>
            <select value={selectedSubject} onChange={e => setSelectedSubject(e.target.value)}
              className="mt-1 flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground">
              {subjects.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex items-end">
            <Button onClick={handleGenerate} className="gradient-gold text-primary-foreground w-full">
              <Key className="h-4 w-4 mr-1" /> Generate Code
            </Button>
          </div>
        </div>
      </div>

      {/* Active Session Codes */}
      <div className="bg-card rounded-xl border border-primary/10 p-5 card-shadow animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-card-foreground">Active Session Codes</h3>
          <Button size="sm" variant="ghost" onClick={refresh} className="text-primary hover:bg-primary/10 text-xs">Refresh</Button>
        </div>
        {sessions.filter(s => Date.now() < s.expiresAt).length === 0 ? (
          <p className="text-sm text-muted-foreground">No active sessions. Generate a code above.</p>
        ) : (
          <div className="grid gap-3">
            {sessions.filter(s => Date.now() < s.expiresAt).map(s => (
              <div key={s.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
                <div>
                  <p className="text-sm text-card-foreground">{s.department} — {s.subject}</p>
                  <p className="text-xs text-muted-foreground">{s.date} • Expires in {Math.max(0, Math.round((s.expiresAt - Date.now()) / 60000))} min</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-lg font-bold text-accent tracking-widest bg-accent/10 px-3 py-1 rounded border border-accent/20">{s.code}</span>
                  <Button size="sm" variant="ghost" onClick={() => { navigator.clipboard.writeText(s.code); toast.success("Code copied!"); }}
                    className="text-primary hover:bg-primary/10 h-8 w-8 p-0"><Copy className="h-4 w-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <DepartmentFilter selected={deptFilter} onChange={setDeptFilter} />

      {/* Attendance per Session */}
      <div className="grid gap-4">
        {filteredSessions.slice().reverse().map(s => {
          const studentList = getSessionStudents(s.id, s.department);
          return (
            <div key={s.id} className="bg-card rounded-xl border border-primary/10 card-shadow animate-fade-in overflow-hidden">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-card-foreground">{s.subject} — {s.department}</h4>
                  <p className="text-xs text-muted-foreground">{s.date} • Code: <span className="font-mono text-primary">{s.code}</span></p>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-success">{studentList.filter(st => st.status === "Present").length} Present</span>
                  <span className="text-destructive">{studentList.filter(st => st.status === "Absent").length} Absent</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted/50 border-b border-border">
                      <th className="text-left px-4 py-2 text-xs font-semibold text-primary uppercase">Name</th>
                      <th className="text-left px-4 py-2 text-xs font-semibold text-primary uppercase">Reg No</th>
                      <th className="text-left px-4 py-2 text-xs font-semibold text-primary uppercase">Department</th>
                      <th className="text-left px-4 py-2 text-xs font-semibold text-primary uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {studentList.map(st => (
                      <tr key={st.id} className="hover:bg-primary/5 transition-colors">
                        <td className="px-4 py-2 text-sm text-card-foreground">{st.name}</td>
                        <td className="px-4 py-2 text-sm text-muted-foreground">{st.regNumber}</td>
                        <td className="px-4 py-2 text-sm text-muted-foreground">{st.department}</td>
                        <td className="px-4 py-2">
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium border ${
                            st.status === "Present" ? "bg-success/10 text-success border-success/20" : "bg-destructive/10 text-destructive border-destructive/20"
                          }`}>{st.status}</span>
                        </td>
                      </tr>
                    ))}
                    {studentList.length === 0 && (
                      <tr><td colSpan={4} className="px-4 py-6 text-center text-sm text-muted-foreground">No students registered in this department yet.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
        {filteredSessions.length === 0 && (
          <div className="bg-card rounded-xl border border-border p-8 text-center text-muted-foreground text-sm">
            No attendance sessions found. Generate a session code to get started.
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAttendance;
