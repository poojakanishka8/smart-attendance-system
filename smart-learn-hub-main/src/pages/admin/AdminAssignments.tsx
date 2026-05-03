import { useState, useEffect } from "react";
import { getSharedAssignments, saveSharedAssignments, getSubmissions, SharedAssignment, getUsers } from "@/lib/store";
import { departments, departmentSubjects } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import DepartmentFilter from "@/components/DepartmentFilter";
import { Plus, FileText, Trash2, Users, User } from "lucide-react";
import { toast } from "sonner";

const AdminAssignments = () => {
  const [deptFilter, setDeptFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDept, setNewDept] = useState(departments[0]);
  const [newSubject, setNewSubject] = useState(departmentSubjects[departments[0]][0]);
  const [newDue, setNewDue] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newMax, setNewMax] = useState("100");
  const [assignTo, setAssignTo] = useState<"all" | "specific">("all");
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setTick(t => t + 1), 3000);
    return () => clearInterval(interval);
  }, []);

  const assignments = getSharedAssignments();
  const submissions = getSubmissions();
  const students = getUsers().filter(u => u.role === "student");
  const filtered = deptFilter === "All" ? assignments : assignments.filter(a => a.department === deptFilter);
  const deptStudents = students.filter(s => s.department === newDept);

  const toggleStudent = (id: string) => {
    setSelectedStudents(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]);
  };

  const handleCreate = () => {
    if (!newTitle || !newSubject || !newDue) return;
    const updated = [...assignments, {
      id: String(Date.now()), title: newTitle, subject: newSubject, department: newDept, dueDate: newDue,
      description: newDesc, status: "Pending" as const, maxMarks: Number(newMax),
      submittedBy: [], postedBy: "admin",
      assignedTo: assignTo === "specific" ? selectedStudents : undefined,
    }];
    saveSharedAssignments(updated);
    setNewTitle(""); setNewDue(""); setNewDesc(""); setNewMax("100");
    setSelectedStudents([]); setAssignTo("all");
    setShowForm(false);
    toast.success("Assignment posted!");
  };

  const deleteAssignment = (id: string) => {
    saveSharedAssignments(assignments.filter(a => a.id !== id));
    toast.success("Assignment deleted");
    setTick(t => t + 1);
  };

  const getSubmissionsForAssignment = (id: string) => submissions.filter(s => s.assignmentId === id);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 space-y-6">
      <div className="flex items-center justify-between animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground">Assignments</h1>
        <Button onClick={() => setShowForm(!showForm)} className="gradient-gold text-primary-foreground">
          <Plus className="h-4 w-4 mr-1" />{showForm ? "Cancel" : "New Assignment"}
        </Button>
      </div>

      <DepartmentFilter selected={deptFilter} onChange={setDeptFilter} />

      {showForm && (
        <div className="bg-card rounded-xl border border-primary/20 p-5 card-shadow animate-fade-in space-y-4">
          <h3 className="font-semibold text-card-foreground">Post New Assignment</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><Label className="text-muted-foreground">Title</Label><Input value={newTitle} onChange={e => setNewTitle(e.target.value)} className="mt-1 bg-muted border-border" /></div>
            <div>
              <Label className="text-muted-foreground">Department</Label>
              <select value={newDept} onChange={e => { setNewDept(e.target.value); setNewSubject(departmentSubjects[e.target.value]?.[0] || ""); setSelectedStudents([]); }}
                className="mt-1 flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground">
                {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <Label className="text-muted-foreground">Subject</Label>
              <select value={newSubject} onChange={e => setNewSubject(e.target.value)}
                className="mt-1 flex h-10 w-full rounded-md border border-border bg-muted px-3 py-2 text-sm text-foreground">
                {(departmentSubjects[newDept] || []).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div><Label className="text-muted-foreground">Due Date</Label><Input type="date" value={newDue} onChange={e => setNewDue(e.target.value)} className="mt-1 bg-muted border-border" /></div>
            <div><Label className="text-muted-foreground">Max Marks</Label><Input type="number" value={newMax} onChange={e => setNewMax(e.target.value)} className="mt-1 bg-muted border-border" /></div>
          </div>
          <div><Label className="text-muted-foreground">Description</Label><Textarea value={newDesc} onChange={e => setNewDesc(e.target.value)} className="mt-1 bg-muted border-border" /></div>

          {/* Assign to */}
          <div className="space-y-2">
            <Label className="text-muted-foreground">Assign To</Label>
            <div className="flex gap-3">
              <button onClick={() => setAssignTo("all")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                  assignTo === "all" ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground"
                }`}><Users className="h-3.5 w-3.5" /> All Students</button>
              <button onClick={() => setAssignTo("specific")}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                  assignTo === "specific" ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground"
                }`}><User className="h-3.5 w-3.5" /> Specific Students</button>
            </div>
            {assignTo === "specific" && (
              <div className="flex flex-wrap gap-2 mt-2">
                {deptStudents.map(s => (
                  <button key={s.id} onClick={() => toggleStudent(s.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                      selectedStudents.includes(s.id) ? "border-primary bg-primary/10 text-primary" : "border-border bg-muted text-muted-foreground"
                    }`}>{s.name}</button>
                ))}
                {deptStudents.length === 0 && <p className="text-xs text-muted-foreground">No students in this department.</p>}
              </div>
            )}
          </div>

          <Button onClick={handleCreate} className="gradient-gold text-primary-foreground">Post Assignment</Button>
        </div>
      )}

      <div className="grid gap-4">
        {filtered.map(a => {
          const subs = getSubmissionsForAssignment(a.id);
          return (
            <div key={a.id} className="bg-card rounded-xl border border-primary/10 p-5 card-shadow hover:card-shadow-hover gold-border-hover transition-all animate-fade-in">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20"><FileText className="h-5 w-5 text-primary" /></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-card-foreground">{a.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground bg-muted border border-border px-2 py-1 rounded-full">{a.department}</span>
                      <span className="text-xs text-primary bg-primary/10 border border-primary/20 px-2 py-1 rounded-full">{a.subject}</span>
                      <Button size="sm" variant="ghost" onClick={() => deleteAssignment(a.id)} className="text-destructive hover:bg-destructive/10 h-7 w-7 p-0"><Trash2 className="h-3.5 w-3.5" /></Button>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{a.description}</p>
                  <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                    <span>Due: {a.dueDate}</span>
                    <span>Max: {a.maxMarks}</span>
                    {(a as any).assignedTo && <span className="text-primary">Assigned to {(a as any).assignedTo.length} student(s)</span>}
                  </div>

                  {subs.length > 0 && (
                    <div className="mt-4">
                      <h4 className="text-xs font-semibold text-primary uppercase flex items-center gap-1 mb-2"><Users className="h-3 w-3" /> Submissions ({subs.length})</h4>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="bg-muted/50 border-b border-border">
                              <th className="text-left px-3 py-1.5 text-xs font-semibold text-primary uppercase">Student</th>
                              <th className="text-left px-3 py-1.5 text-xs font-semibold text-primary uppercase">Reg No</th>
                              <th className="text-left px-3 py-1.5 text-xs font-semibold text-primary uppercase">Submitted</th>
                              <th className="text-left px-3 py-1.5 text-xs font-semibold text-primary uppercase">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border">
                            {subs.map((s, i) => (
                              <tr key={i} className="hover:bg-primary/5">
                                <td className="px-3 py-1.5 text-sm text-card-foreground">{s.studentName}</td>
                                <td className="px-3 py-1.5 text-sm text-muted-foreground">{s.regNumber}</td>
                                <td className="px-3 py-1.5 text-xs text-muted-foreground">{new Date(s.submittedAt).toLocaleDateString()}</td>
                                <td className="px-3 py-1.5"><span className="px-2 py-0.5 rounded-full text-xs font-medium border bg-success/10 text-success border-success/20">Submitted</span></td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminAssignments;
